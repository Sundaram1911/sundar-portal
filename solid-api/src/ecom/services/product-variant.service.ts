import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { ModuleRef  } from "@nestjs/core";
import { EntityManager } from 'typeorm';
import { CRUDService } from '@solidxai/core';
import { ProductVariant } from '../entities/product-variant.entity';
import { ProductVariantRepository } from '../repositories/product-variant.repository';

@Injectable()
export class ProductVariantService extends CRUDService<ProductVariant>{
  constructor(
    @InjectEntityManager("default")
    readonly entityManager: EntityManager,
    readonly repo: ProductVariantRepository,
    readonly moduleRef: ModuleRef,
      
 ) {
   super(entityManager, repo, 'productVariant', 'ecom', moduleRef);
 }
}