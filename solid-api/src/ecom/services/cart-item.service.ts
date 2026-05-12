import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { ModuleRef  } from "@nestjs/core";
import { EntityManager } from 'typeorm';
import { CRUDService } from '@solidxai/core';
import { CartItem } from '../entities/cart-item.entity';
import { CartItemRepository } from '../repositories/cart-item.repository';

@Injectable()
export class CartItemService extends CRUDService<CartItem>{
  constructor(
    @InjectEntityManager("default")
    readonly entityManager: EntityManager,
    readonly repo: CartItemRepository,
    readonly moduleRef: ModuleRef,
      
 ) {
   super(entityManager, repo, 'cartItem', 'ecom', moduleRef);
 }
}