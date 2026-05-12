import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { ModuleRef  } from "@nestjs/core";
import { EntityManager } from 'typeorm';
import { CRUDService } from '@solidxai/core';
import { Cart } from '../entities/cart.entity';
import { CartRepository } from '../repositories/cart.repository';

@Injectable()
export class CartService extends CRUDService<Cart>{
  constructor(
    @InjectEntityManager("default")
    readonly entityManager: EntityManager,
    readonly repo: CartRepository,
    readonly moduleRef: ModuleRef,
      
 ) {
   super(entityManager, repo, 'cart', 'ecom', moduleRef);
 }
}