import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import bcrypt from 'bcrypt';

@Injectable()
export class UserService {
	constructor(
		@InjectRepository(User) private readonly userRepo: Repository<User>,
	) {}

	async createUser(username: string, password: string) {
		const exists = await this.userRepo.findOne({ where: { username } });
		if (exists) throw new ConflictException('User already exists with the username');

		const hashed = await bcrypt.hash(password, 10);
		const user = this.userRepo.create({ username, password: hashed });
		return this.userRepo.save(user);
	}

	async findById(id: string) {
		const user = await this.userRepo.findOne({ where: { id } });
		if (!user) throw new NotFoundException('User not found');
		return user;
	}

	async findByUsername(username: string) {
		return this.userRepo.findOne({ where: { username } });
	}

	async validateCredentials(username: string, password: string) {
		const user = await this.findByUsername(username);
		if (!user) return null;
		const isValid = await bcrypt.compare(password, user.password);
		return isValid ? user : null;
	}

	async getAll() {
		return this.userRepo.find();
	}

	async remove(id: string) {
		const res = await this.userRepo.delete(id);
		return res.affected && res.affected > 0;
	}
}
