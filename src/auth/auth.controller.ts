import { Controller, Get, Post, Render, Body, Redirect, Query } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    // Exibe o formulário de login
    @Get('login')
    @Render('auth/login')
    showLogin(@Query('error') error?: string) {
        return { error };
    }

    // Processa login
    @Post('login')
    @Redirect('/')
    async login(@Body() body: { login: string; password: string }) {
        const user = await this.authService.validateUser(body.login, body.password);
        if (!user) {
            return { url: '/auth/login?error=Senha%20errada' };
        }
        // Salvar sessão ou cookie JWT
        return { url: '/' };
    }

    // Exibe o formulário de registro
    @Get('register')
    @Render('auth/register')
    showRegister() {
        return {};
    }

    // Processa registro
    @Post('register')
    @Redirect('/auth/login')
    async register(@Body() body: { email: string; password: string }) {
        await this.authService.register(body.email, body.password);
        return { url: '/auth/login' };
    }

}
