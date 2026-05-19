import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { ModuleRef  } from "@nestjs/core";
import { EntityManager } from 'typeorm';
import { CRUDService } from '@solidxai/core';
import { Shipment } from '../entities/shipment.entity';
import { ShipmentRepository } from '../repositories/shipment.repository';

@Injectable()
export class ShipmentService extends CRUDService<Shipment>{
  constructor(
    @InjectEntityManager("default")
    readonly entityManager: EntityManager,
    readonly repo: ShipmentRepository,
    readonly moduleRef: ModuleRef,
      
 ) {
   super(entityManager, repo, 'shipment', 'ecom', moduleRef);
 }
}