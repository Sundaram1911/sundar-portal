import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { ModuleRef  } from "@nestjs/core";
import { EntityManager } from 'typeorm';
import { CRUDService } from '@solidxai/core';
import { Payment } from '../entities/payment.entity';
import { PaymentRepository } from '../repositories/payment.repository';

@Injectable()
export class PaymentService extends CRUDService<Payment>{
  constructor(
    @InjectEntityManager("default")
    readonly entityManager: EntityManager,
    readonly repo: PaymentRepository,
    readonly moduleRef: ModuleRef,
      
 ) {
   super(entityManager, repo, 'payment', 'ecom', moduleRef);
 }
}