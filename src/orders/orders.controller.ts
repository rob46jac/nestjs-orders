import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from "@nestjs/common";
import { OrdersService } from "./orders.service";

@Controller("api/orders")
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  findAll(
    @Query("product_id") product_id?: string,
    @Query("status") status?: string,
    @Query("limit") limit?: string,
  ) {
    return this.ordersService.findAll({
      product_id: product_id ? +product_id : undefined,
      status,
      limit: limit ? +limit : undefined,
    });
  }

  @Post()
  create(
    @Body("product_id") product_id: number,
    @Body("quantity") quantity: number,
    @Body("unit_price") unit_price: number,
    @Body("notes") notes?: string,
  ) {
    return this.ordersService.create(product_id, quantity, unit_price, notes);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.ordersService.findOne(id);
  }

  @Patch(":id/status")
  updateStatus(@Param("id") id: string, @Body("status") status: string) {
    return this.ordersService.updateStatus(id, status);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.ordersService.remove(id);
  }
}
