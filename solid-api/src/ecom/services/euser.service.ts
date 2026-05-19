import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { ModuleRef  } from "@nestjs/core";
import { EntityManager } from 'typeorm';
import { CRUDService } from '@solidxai/core';
import { Euser } from '../entities/euser.entity';
import { EuserRepository } from '../repositories/euser.repository';

@Injectable()
export class EuserService extends CRUDService<Euser>{
  constructor(
    @InjectEntityManager("default")
    readonly entityManager: EntityManager,
    readonly repo: EuserRepository,
    readonly moduleRef: ModuleRef,
      
 ) {
   super(entityManager, repo, 'euser', 'ecom', moduleRef);
 }
}