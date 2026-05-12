import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { ModuleRef  } from "@nestjs/core";
import { EntityManager } from 'typeorm';
import { CRUDService } from '@solidxai/core';
import { ProductImage } from '../entities/product-image.entity';
import { ProductImageRepository } from '../repositories/product-image.repository';

@Injectable()
export class ProductImageService extends CRUDService<ProductImage>{
  constructor(
    @InjectEntityManager("default")
    readonly entityManager: EntityManager,
    readonly repo: ProductImageRepository,
    readonly moduleRef: ModuleRef,
      
 ) {
   super(entityManager, repo, 'productImage', 'ecom', moduleRef);
 }
}