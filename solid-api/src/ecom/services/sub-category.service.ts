import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { ModuleRef  } from "@nestjs/core";
import { EntityManager } from 'typeorm';
import { CRUDService } from '@solidxai/core';
import { SubCategory } from '../entities/sub-category.entity';
import { SubCategoryRepository } from '../repositories/sub-category.repository';

@Injectable()
export class SubCategoryService extends CRUDService<SubCategory>{
  constructor(
    @InjectEntityManager("default")
    readonly entityManager: EntityManager,
    readonly repo: SubCategoryRepository,
    readonly moduleRef: ModuleRef,
      
 ) {
   super(entityManager, repo, 'subCategory', 'ecom', moduleRef);
 }
}