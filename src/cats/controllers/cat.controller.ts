import { Controller, Get, HttpCode, HttpStatus, Param, Post, Body } from '@nestjs/common';
import { CreateCatDto } from './../dtos';
import { CatService } from './../services';
import { CatInterface } from '../interfaces';

@Controller('cats')
export class CatContoller{
  constructor(private readonly catService: CatService) { }
  
  @Get()
  @HttpCode(HttpStatus.OK)
  public getAllCats(): Promise<CatInterface[]> {
    return this.catService.findAll();
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  public getCat(
    @Param('id') id: string,
  ): Promise<CatInterface> {
    return this.catService.findById(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  public createCat(
    @Body() dto: CreateCatDto,
  ) :Promise<CatInterface> {
    return this.catService.create(dto);
  }
}
