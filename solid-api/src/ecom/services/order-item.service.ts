import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { ModuleRef  } from "@nestjs/core";
import { EntityManager } from 'typeorm';
import { CRUDService } from '@solidxai/core';
import { OrderItem } from '../entities/order-item.entity';
import { OrderItemRepository } from '../repositories/order-item.repository';

@Injectable()
export class OrderItemService extends CRUDService<OrderItem>{
  constructor(
    @InjectEntityManager("default")
    readonly entityManager: EntityManager,
    readonly repo: OrderItemRepository,
    readonly moduleRef: ModuleRef,
      
 ) {
   super(entityManager, repo, 'orderItem', 'ecom', moduleRef);
 }
}
