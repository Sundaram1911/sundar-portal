import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { ModuleRef  } from "@nestjs/core";
import { EntityManager } from 'typeorm';
import { CRUDService } from '@solidxai/core';
import { Address } from '../entities/address.entity';
import { AddressRepository } from '../repositories/address.repository';

@Injectable()
export class AddressService extends CRUDService<Address>{
  constructor(
    @InjectEntityManager("default")
    readonly entityManager: EntityManager,
    readonly repo: AddressRepository,
    readonly moduleRef: ModuleRef,
      
 ) {
   super(entityManager, repo, 'address', 'ecom', moduleRef);
 }
}