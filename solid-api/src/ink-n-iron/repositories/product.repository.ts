import { Injectable } from '@nestjs/common';
import { RequestContextService, SecurityRuleRepository, SolidBaseRepository } from '@solidstarters/solid-core';
import { DataSource } from 'typeorm';
import { Product } from '../entities/product.entity';

@Injectable()
export class ProductRepository extends SolidBaseRepository<Product> {
    constructor(
        readonly dataSource: DataSource,
        readonly requestContextService: RequestContextService,
        readonly securityRuleRepository: SecurityRuleRepository,
    ) {
        super(Product, dataSource, requestContextService, securityRuleRepository);
    }
}