import { Controller, Post, Body, Param, UploadedFiles, UseInterceptors, Put, Get, Query, Delete, Patch } from '@nestjs/common';
import { AnyFilesInterceptor } from "@nestjs/platform-express";
import { ApiBearerAuth, ApiQuery, ApiTags } from '@nestjs/swagger';
import { CartItemService } from '../services/cart-item.service';
import { CreateCartItemDto } from '../dtos/create-cart-item.dto';
import { UpdateCartItemDto } from '../dtos/update-cart-item.dto';
import { Public, Auth, AuthType } from '@solidxai/core';
import { EcomAuthGuard } from '../guards/ecom-auth.guard';
import { UseGuards } from '@nestjs/common';

enum ShowSoftDeleted {
  INCLUSIVE = "inclusive",
  EXCLUSIVE = "exclusive",
}

@ApiTags('Ecom')
@Controller('cart-item')
@UseGuards(EcomAuthGuard)
export class CartItemController {
  constructor(private readonly service: CartItemService) {}
  @Post()
  @Public()
  @Auth(AuthType.None)
  @UseInterceptors(AnyFilesInterceptor())
  create(@Body() createDto: CreateCartItemDto, @UploadedFiles() files: Array<Express.Multer.File>) {
    return this.service.create(createDto, files);
  }
  @Post('/bulk')
  @Public()
  @Auth(AuthType.None)
  @UseInterceptors(AnyFilesInterceptor())
  insertMany(@Body() createDtos: CreateCartItemDto[], @UploadedFiles() filesArray: Express.Multer.File[][] = []) {
    return this.service.insertMany(createDtos, filesArray);
  }

  @Put(':id')
  @Public()
  @Auth(AuthType.None)
  @UseInterceptors(AnyFilesInterceptor())
  update(@Param('id') id: number, @Body() updateDto: UpdateCartItemDto, @UploadedFiles() files: Array<Express.Multer.File>) {
    return this.service.update(id, updateDto, files);
  }
  @Patch(':id')
  @Public()
  @Auth(AuthType.None)
  @UseInterceptors(AnyFilesInterceptor())
  partialUpdate(@Param('id') id: number, @Body() updateDto: UpdateCartItemDto, @UploadedFiles() files: Array<Express.Multer.File>) {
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
  async findMany(@Query() query: any) { 
    return this.service.find(query);  
  }
  @Get(':id')
  @Public()
  @Auth(AuthType.None)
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
