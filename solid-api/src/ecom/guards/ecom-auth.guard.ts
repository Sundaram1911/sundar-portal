import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { ECOM_PUBLIC_KEY } from '../decorators/ecom-public.decorator';

@Injectable()
export class EcomAuthGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
    private reflector: Reflector
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // Check if this endpoint is marked as truly public (e.g. browsing products/categories)
    const isEcomPublic = this.reflector.getAllAndOverride<boolean>(ECOM_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);
    
    if (!token) {
      if (isEcomPublic) {
        return true; // Allow unauthenticated access ONLY for truly public endpoints
      }
      throw new UnauthorizedException('EcomToken missing. Access Denied.');
    }
    
    try {
      const secret = this.configService.get('IAM_JWT_SECRET') || this.configService.get('JWT_SECRET') || 'ecom_secret_key';
      const payload = await this.jwtService.verifyAsync(token, { secret });
      
      request['euser'] = payload;
      request['user'] = payload;
    } catch (err: any) {
      if (isEcomPublic) {
        return true; // If token is invalid but endpoint is public, still allow access
      }
      throw new UnauthorizedException(`Invalid EcomToken: ${err.message}`);
    }
    return true;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const authHeader = request.headers.authorization;
    if (!authHeader) return undefined;
    
    const [type, token] = authHeader.split(/\s+/);
    return type?.toLowerCase() === 'bearer' ? token : undefined;
  }
}
