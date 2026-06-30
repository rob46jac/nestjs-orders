import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity("orders")
export class Order {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "int" })
  product_id: number;

  @Column({ type: "int" })
  quantity: number;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  unit_price: number;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  total_price: number;

  @Column({ type: "varchar", length: 50, default: "pending" })
  status: string;

  @Column({ type: "text", nullable: true })
  notes: string;

  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updated_at: Date;
}
