import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  ParseUUIDPipe,
} from "@nestjs/common";
import { PendingRegistrationsService } from "../services/pending-registrations.service";

@Controller("pending-registrations")
export class PendingRegistrationsController {
  constructor(private readonly service: PendingRegistrationsService) {}

  @Get()
  async findAll() {
    const data = await this.service.findAll();
    return {
      status: 200,
      success: true,
      data,
    };
  }

  @Post(":id/approve")
  async approve(@Param("id", ParseUUIDPipe) id: string) {
    const user = await this.service.approve(id);
    return {
      status: 201,
      success: true,
      message: "Registration approved and user created",
      data: user,
    };
  }

  @Delete(":id/reject")
  async reject(@Param("id", ParseUUIDPipe) id: string) {
    await this.service.reject(id);
    return {
      status: 200,
      success: true,
      message: "Registration rejected",
    };
  }
}
