import { Controller, Post, Body, Param, UploadedFiles, UseInterceptors, Put, Get, Query, Delete, Patch } from '@nestjs/common';
import { AnyFilesInterceptor } from "@nestjs/platform-express";
import { ApiBearerAuth, ApiQuery, ApiTags } from '@nestjs/swagger';
import { ProductVariantService } from '../services/product-variant.service';
import { CreateProductVariantDto } from '../dtos/create-product-variant.dto';
import { UpdateProductVariantDto } from '../dtos/update-product-variant.dto';
import { Public, Auth, AuthType } from '@solidxai/core';
import { EcomAuthGuard } from '../guards/ecom-auth.guard';
import { UseGuards } from '@nestjs/common';
import { EcomPublic } from '../decorators/ecom-public.decorator';

enum ShowSoftDeleted {
  INCLUSIVE = "inclusive",
  EXCLUSIVE = "exclusive",
}

@ApiTags('Ecom')
@Controller('product-variant')
@UseGuards(EcomAuthGuard)
export class ProductVariantController {
  constructor(private readonly service: ProductVariantService) {}
  @Post()
  @Public()
  @Auth(AuthType.None)
  @UseInterceptors(AnyFilesInterceptor())
  create(@Body() createDto: CreateProductVariantDto, @UploadedFiles() files: Array<Express.Multer.File>) {
    return this.service.create(createDto, files);
  }
  @Post('/bulk')
  @Public()
  @Auth(AuthType.None)
  @UseInterceptors(AnyFilesInterceptor())
  insertMany(@Body() createDtos: CreateProductVariantDto[], @UploadedFiles() filesArray: Express.Multer.File[][] = []) {
    return this.service.insertMany(createDtos, filesArray);
  }

  @Put(':id')
  @Public()
  @Auth(AuthType.None)
  @UseInterceptors(AnyFilesInterceptor())
  update(@Param('id') id: number, @Body() updateDto: UpdateProductVariantDto, @UploadedFiles() files: Array<Express.Multer.File>) {
    return this.service.update(id, updateDto, files);
  }
  @Patch(':id')
  @Public()
  @Auth(AuthType.None)
  @UseInterceptors(AnyFilesInterceptor())
  partialUpdate(@Param('id') id: number, @Body() updateDto: UpdateProductVariantDto, @UploadedFiles() files: Array<Express.Multer.File>) {
    return this.service.update(id, updateDto, files, true);
  }
  @Post('/bulk-recover')
  @Public()
  @Auth(AuthType.None)
  async recoverMany(@Body() ids: number[]) {
    return this.service.recoverMany(ids);
  }
  @Get('/recover/:id')
  @Public()
  @Auth(AuthType.None)
  async recover(@Param('id') id: number) {
    return this.service.recover(id);
  }
    

  @ApiQuery({ name: 'showSoftDeleted', required: false, enum: ShowSoftDeleted })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'offset', required: false, type: Number })
  @ApiQuery({ name: 'fields', required: false, type: Array })
  @ApiQuery({ name: 'sort', required: false, type: Array }) 
  @ApiQuery({ name: 'groupBy', required: false, type: Array })
  @ApiQuery({ name: 'populate', required: false, type: Array })
  @ApiQuery({ name: 'populateMedia', required: false, type: Array })
  @ApiQuery({ name: 'filters', required: false, type: Array })
  @Get()
  @Public()
  @Auth(AuthType.None)
  @EcomPublic()
  async findMany(@Query() query: any) { 
    return this.service.find(query);  
  }
  @Get(':id')
  @Public()
  @Auth(AuthType.None)
  @EcomPublic()
  async findOne(@Param('id') id: string, @Query() query: any) {
    return this.service.findOne(+id, query);
  }
  @Delete('/bulk')
  @Public()
  @Auth(AuthType.None)
  async deleteMany(@Body() ids: number[]) {
    return this.service.deleteMany(ids);
  }
  @Delete(':id')
  @Public()
  @Auth(AuthType.None)
  async delete(@Param('id') id: number) {
    return this.service.delete(id);
  }
}
