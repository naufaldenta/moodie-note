import { FormEvent, useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LogIn, Mail, Lock, BookOpen } from 'lucide-react';

interface LoginForm {
    email: string;
    password: string;
}

export default function Login() {
    const { data, setData, post, processing, errors, reset } = useForm<LoginForm>({
        email: '',
        password: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/login', {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Masuk - Moodie" />
            
            <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
                <div className="w-full max-w-md">
                
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-800 rounded-2xl mb-4">
                            <BookOpen className="h-8 w-8 text-white" />
                        </div>
                        <h1 className="text-3xl font-bold text-slate-900">Moodie</h1>
                        <p className="text-slate-600 mt-2">Aplikasi catatan digital yang simpel</p>
                    </div>

                    <Card className="border-0 shadow-lg">
                        <CardHeader className="text-center">
                            <CardTitle className="flex items-center justify-center gap-2 text-xl">
                                <LogIn className="h-5 w-5" />
                                Masuk ke Akun
                            </CardTitle>
                            <CardDescription>
                                Masukkan email dan password untuk melanjutkan
                            </CardDescription>
                        </CardHeader>
                        
                        <CardContent>
                            <form onSubmit={submit} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="flex items-center gap-2">
                                        <Mail className="h-4 w-4" />
                                        Email
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="nama@email.com"
                                        className="h-11"
                                        required
                                    />
                                    {errors.email && (
                                        <p className="text-sm text-red-600">{errors.email}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="password" className="flex items-center gap-2">
                                        <Lock className="h-4 w-4" />
                                        Password
                                    </Label>
                                    <Input
                                        id="password"
                                        type="password"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="Masukkan password"
                                        className="h-11"
                                        required
                                    />
                                    {errors.password && (
                                        <p className="text-sm text-red-600">{errors.password}</p>
                                    )}
                                </div>

                                <Button 
                                    type="submit" 
                                    className="w-full h-11 bg-slate-800 hover:bg-slate-700"
                                    disabled={processing}
                                >
                                    {processing ? 'Sedang masuk...' : 'Masuk'}
                                </Button>
                            </form>

                            <div className="mt-6 text-center">
                                <p className="text-slate-600">
                                    Belum punya akun?{' '}
                                    <Link 
                                        href="/register" 
                                        className="font-medium text-slate-800 hover:text-slate-600"
                                    >
                                        Daftar sekarang
                                    </Link>
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}
