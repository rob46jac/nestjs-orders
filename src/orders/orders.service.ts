import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Order } from "./orders.entity";

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly repo: Repository<Order>,
  ) {}

  async findAll(filters: {
    product_id?: number;
    status?: string;
    limit?: number;
  }) {
    const where: any = {};
    if (filters.product_id) where.product_id = filters.product_id;
    if (filters.status) where.status = filters.status;
    return this.repo.find({
      where,
      order: { created_at: "DESC" },
      take: filters.limit || 50,
    });
  }

  async create(
    product_id: number,
    quantity: number,
    unit_price: number,
    notes?: string,
  ) {
    const total_price = +(+quantity * +unit_price).toFixed(2);
    const order = this.repo.create({
      product_id,
      quantity,
      unit_price,
      total_price,
      notes,
    });
    return this.repo.save(order);
  }

  async findOne(id: string) {
    const order = await this.repo.findOne({ where: { id } });
    if (!order) throw new NotFoundException("Order not found");
    return order;
  }

  async updateStatus(id: string, status: string) {
    const order = await this.findOne(id);
    order.status = status;
    return this.repo.save(order);
  }

  async remove(id: string) {
    const order = await this.findOne(id);
    return this.repo.remove(order);
  }
}
