import { Injectable } from '@nestjs/common';
import { InjectEntityManager, InjectRepository } from '@nestjs/typeorm';
import { DiscoveryService, ModuleRef  } from "@nestjs/core";
import { EntityManager, Repository } from 'typeorm';

import { CRUDService } from '@solidstarters/solid-core';
import { ModelMetadataService } from '@solidstarters/solid-core';
import { ModuleMetadataService } from '@solidstarters/solid-core';
import { ConfigService } from '@nestjs/config';
import { FileService } from '@solidstarters/solid-core';
import { CrudHelperService } from '@solidstarters/solid-core';

import { Product } from '../entities/product.entity';
import { ProductRepository } from '../repositories/product.repository';

@Injectable()
export class ProductService extends CRUDService<Product>{
  constructor(
    readonly modelMetadataService: ModelMetadataService,
    readonly moduleMetadataService: ModuleMetadataService,
    readonly configService: ConfigService,
    readonly fileService: FileService,
    readonly discoveryService: DiscoveryService,
    readonly crudHelperService: CrudHelperService,
    @InjectEntityManager()
    readonly entityManager: EntityManager,
    readonly repo: ProductRepository,
    readonly moduleRef: ModuleRef

 ) {
   super(modelMetadataService, moduleMetadataService,  configService, fileService,  discoveryService, crudHelperService,entityManager, repo, 'product', 'ink-n-iron', moduleRef);
 }
}
