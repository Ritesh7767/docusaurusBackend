import { InjectRepository } from "@nestjs/typeorm";
import { Injectable, ConflictException, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { User } from "../user/user.entity";
import { Repository } from "typeorm";
import { UserDto } from "./dto/auth.dto";
import { JwtService } from '@nestjs/jwt'
import bcrypt from 'bcrypt'
import {Response} from 'express'

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User) private readonly userRepo: Repository<User>,
        private readonly jwtService: JwtService
    ) { }

    async register(userDto: UserDto) {

        const { username, password } = userDto
        const exists = await this.userRepo.findOne({ where: { username: userDto.username } })

        if (exists) throw new ConflictException("User already exists with the username")

        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = this.userRepo.create({ username, password: hashedPassword })

        const saved = await this.userRepo.save(newUser)
        // Do not return password hash
        // create a safe copy
        const { password: _pwd, ...safe } = saved as unknown as { password?: string }
        return safe
    }

    async login(userDto: UserDto, res: Response) {

        const { username, password } = userDto
        const user = await this.userRepo.findOne({ where: { username } })

        if (!user) throw new NotFoundException("Invalid credentials")

        const isPasswordCorrect = await bcrypt.compare(password, user.password)
        if (!isPasswordCorrect) throw new UnauthorizedException("Invalid password")

        const accessToken = this.jwtService.sign({ id: user.id, username: user.username })

        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax' as const,
            maxAge: 24 * 60 * 60 * 1000, // 1 day
        }

        const safeUser = { id: user.id, username: user.username }

        return res
            .cookie('accessToken', accessToken, cookieOptions)
            .json({ user: safeUser })
    }
}