import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { ModuleRef } from "@nestjs/core";
import { EntityManager } from 'typeorm';

import { CRUDService } from '@solidxai/core';
import { ModuleMetadataService } from '@solidxai/core';
import { ConfigService } from '@nestjs/config';

import { Product } from '../entities/product.entity';
import { ProductRepository } from '../repositories/product.repository';

@Injectable()
export class ProductService extends CRUDService<Product> {
  constructor(
    @InjectEntityManager()
    readonly entityManager: EntityManager,
    readonly repo: ProductRepository,
    readonly moduleRef: ModuleRef

  ) {
    super(entityManager, repo, 'product', 'ink-n-iron', moduleRef);
  }
}
