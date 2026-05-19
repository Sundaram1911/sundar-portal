import { Controller, Post, Body, Param, UploadedFiles, UseInterceptors, Put, Get, Query, Delete, Patch, UnauthorizedException, UseGuards, Req } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { AnyFilesInterceptor } from "@nestjs/platform-express";
import { ApiBearerAuth, ApiQuery, ApiTags } from '@nestjs/swagger';
import * as bcrypt from 'bcrypt';
import { EuserService } from '../services/euser.service';
import { CreateEuserDto } from '../dtos/create-euser.dto';
import { UpdateEuserDto } from '../dtos/update-euser.dto';
import { Euser } from '../entities/euser.entity';
import { Public, Auth, AuthType } from '@solidxai/core';
import { EcomAuthGuard } from '../guards/ecom-auth.guard';

enum ShowSoftDeleted {
  INCLUSIVE = "inclusive",
  EXCLUSIVE = "exclusive",
}

@ApiTags('Ecom')
@Controller('euser')
export class EuserController {
  constructor(
    private readonly service: EuserService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService
  ) { }

  @ApiBearerAuth("jwt")
  @Public()
  @Auth(AuthType.None)
  @UseGuards(EcomAuthGuard)
  @Get('profile')
  async getProfile(@Req() req: any, @Query() query: any) {
    // EcomAuthGuard attaches 'euser' (the jwt payload) to the request object
    const payload = req['euser'];
    if (!payload || !payload.sub) {
      throw new UnauthorizedException('User profile not found in token');
    }
    return this.service.findOne(payload.sub, query);
  }

  @Public()
  @Post('register')
  @UseInterceptors(AnyFilesInterceptor())
  async register(@Body() createDto: CreateEuserDto, @UploadedFiles() files: Array<Express.Multer.File>) {
    // Generate salt and hash the password explicitly
    if (createDto.password) {
      const salt = await bcrypt.genSalt();
      createDto.password = await bcrypt.hash(createDto.password, salt);
    }
    const user = await this.service.create(createDto, files) as any;
    const jwtPayload = { sub: user.id || user.userId, email: user.email };
    const secret = this.configService.get('IAM_JWT_SECRET') || this.configService.get('JWT_SECRET') || 'ecom_secret_key';
    const token = await this.jwtService.signAsync(jwtPayload, { secret });
    return { ...user, token };
  }

  @Public()
  @Post('login')
  async login(@Body() body: any) {
    const { email, password } = body;
    const user = await this.service.entityManager.findOne(Euser, { where: { email } });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.password || typeof password !== 'string') {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const { password: _, ...resultUser } = user;
    const jwtPayload = { sub: user.id || user.userId, email: user.email };
    const secret = this.configService.get('IAM_JWT_SECRET') || this.configService.get('JWT_SECRET') || 'ecom_secret_key';
    const token = await this.jwtService.signAsync(jwtPayload, { secret });
    return { ...resultUser, token };
  }


  @ApiBearerAuth("jwt")
  @Post()
  @UseInterceptors(AnyFilesInterceptor())
  create(@Body() createDto: CreateEuserDto, @UploadedFiles() files: Array<Express.Multer.File>) {
    return this.service.create(createDto, files);
  }

  @ApiBearerAuth("jwt")
  @Post('/bulk')
  @UseInterceptors(AnyFilesInterceptor())
  insertMany(@Body() createDtos: CreateEuserDto[], @UploadedFiles() filesArray: Express.Multer.File[][] = []) {
    return this.service.insertMany(createDtos, filesArray);
  }


  @ApiBearerAuth("jwt")
  @Put(':id')
  @UseInterceptors(AnyFilesInterceptor())
  update(@Param('id') id: number, @Body() updateDto: UpdateEuserDto, @UploadedFiles() files: Array<Express.Multer.File>) {
    return this.service.update(id, updateDto, files);
  }

  @ApiBearerAuth("jwt")
  @Patch(':id')
  @UseInterceptors(AnyFilesInterceptor())
  partialUpdate(@Param('id') id: number, @Body() updateDto: UpdateEuserDto, @UploadedFiles() files: Array<Express.Multer.File>) {
    return this.service.update(id, updateDto, files, true);
  }

  @ApiBearerAuth("jwt")
  @Post('/bulk-recover')
  async recoverMany(@Body() ids: number[]) {
    return this.service.recoverMany(ids);
  }

  @ApiBearerAuth("jwt")
  @Get('/recover/:id')
  async recover(@Param('id') id: number) {
    return this.service.recover(id);
  }

  @ApiBearerAuth("jwt")
  @ApiQuery({ name: 'showSoftDeleted', required: false, enum: ShowSoftDeleted })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'offset', required: false, type: Number })
  @ApiQuery({ name: 'fields', required: false, type: Array })
  @ApiQuery({ name: 'sort', required: false, type: Array })
  @ApiQuery({ name: 'groupBy', required: false, type: Array })
  @ApiQuery({ name: 'populate', required: false, type: Array })
  @ApiQuery({ name: 'populateMedia', required: false, type: Array })
  @ApiQuery({ name: 'filters', required: false, type: Array })
  @Get()
  async findMany(@Query() query: any) {
    return this.service.find(query);
  }

  @ApiBearerAuth("jwt")
  @Get(':id')
  async findOne(@Param('id') id: string, @Query() query: any) {
    return this.service.findOne(+id, query);
  }

  @ApiBearerAuth("jwt")
  @Delete('/bulk')
  async deleteMany(@Body() ids: number[]) {
    return this.service.deleteMany(ids);
  }

  @ApiBearerAuth("jwt")
  @Delete(':id')
  async delete(@Param('id') id: number) {
    return this.service.delete(id);
  }


}
