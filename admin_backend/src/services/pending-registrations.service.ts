import { Injectable, NotFoundException, ConflictException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { PendingRegistration } from "../entities/pending-registration.entity";
import { UsersService } from "./users.service";
import { CreatePracticeDto, UserStatus } from "../dtos/users/create-practice.dto";

@Injectable()
export class PendingRegistrationsService {
    constructor(
        @InjectRepository(PendingRegistration)
        private repo: Repository<PendingRegistration>,
        private usersService: UsersService,
    ) { }

    async findAll() {
        return this.repo.find({
            order: { createdAt: "DESC" }
        });
    }

    async approve(id: string) {
        const pending = await this.repo.findOne({ where: { id } });
        if (!pending) throw new NotFoundException("Registration not found");

        const existingUser = await this.usersService.findByEmail(pending.email);
        if (existingUser) {
            throw new ConflictException("User with this email already exists");
        }

        // Map to CreatePracticeDto
        // Note: Pending addresses are JSON, CreatePracticeDto expects array of objects
        // The keys should match mostly, but let's be careful.

        // address mapping:
        // Pending JSON: { addressType, country, state, city, zip, zipCode, street, house_no }
        // DTO expects same structure inside addresses array.

        const addresses = Array.isArray(pending.addresses) ? pending.addresses : [];

        const dto: CreatePracticeDto = {
            firstName: pending.firstName,
            middleName: pending.middleName || undefined,
            lastName: pending.lastName,
            email: pending.email,
            phoneNumber: pending.phoneNumber,
            specialization: pending.specialization || undefined,
            practitionerType: pending.practitionerType || undefined,
            status: UserStatus.ACTIVE,
            addresses: addresses.map(addr => ({
                addressType: addr.address_type || "",
                country: addr.country || "",
                state: addr.state || "",
                city: addr.city || "",
                zipCode: addr.zipCode || "",
                street: addr.street || "",
                house_no: addr.house_no || "",
                countryCode: addr.countryCode || undefined
            }))
        };

        // Create user
        const user = await this.usersService.createPractice(dto);

        // Delete pending record
        await this.repo.remove(pending);

        return user;
    }

    async reject(id: string) {
        const pending = await this.repo.findOne({ where: { id } });
        if (!pending) throw new NotFoundException("Registration not found");

        await this.repo.remove(pending);
        return { message: "Rejected successfully" };
    }
}
