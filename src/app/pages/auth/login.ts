import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';
import { AppFloatingConfigurator } from '../../layout/component/app.floatingconfigurator';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [ButtonModule, CheckboxModule, InputTextModule, PasswordModule, FormsModule, RouterModule, RippleModule, AppFloatingConfigurator],
    styles: [`
        :host {
            --brand-primary: #C9A96E;
            --brand-primary-dark: #A8834A;
            --brand-primary-light: #E8D5B0;
            --surface-dark: #0D0D0F;
            --surface-panel: #141418;
            --surface-card: #1A1A20;
            --surface-input: #1E1E26;
            --surface-border: rgba(201, 169, 110, 0.15);
            --surface-border-hover: rgba(201, 169, 110, 0.4);
            --text-primary: #F0EDE8;
            --text-secondary: #9A9590;
            --text-muted: #5A5752;
            font-family: 'Georgia', 'Times New Roman', serif;
        }

        .enterprise-wrapper {
            min-height: 100vh;
            width: 100%;
            background-color: var(--surface-dark);
            display: grid;
            grid-template-columns: 1fr 1fr;
            overflow: hidden;
            position: relative;
        }

        /* ── Left brand panel ── */
        .brand-panel {
            background: var(--surface-panel);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 3rem 3.5rem;
            position: relative;
            overflow: hidden;
            border-right: 1px solid var(--surface-border);
        }

        .brand-panel::before {
            content: '';
            position: absolute;
            top: -120px;
            left: -120px;
            width: 400px;
            height: 400px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(201, 169, 110, 0.08) 0%, transparent 70%);
            pointer-events: none;
        }

        .brand-panel::after {
            content: '';
            position: absolute;
            bottom: -80px;
            right: -80px;
            width: 300px;
            height: 300px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(201, 169, 110, 0.05) 0%, transparent 70%);
            pointer-events: none;
        }

        .brand-logo {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }

        .brand-logo-mark {
            width: 36px;
            height: 36px;
            border: 1.5px solid var(--brand-primary);
            border-radius: 6px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1rem;
            color: var(--brand-primary);
            font-weight: 700;
            letter-spacing: -0.02em;
            font-family: 'Georgia', serif;
        }

        .brand-logo-text {
            font-family: 'Georgia', serif;
            font-size: 1rem;
            color: var(--text-primary);
            letter-spacing: 0.08em;
            text-transform: uppercase;
            font-weight: 400;
        }

        .brand-center {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: 3rem 0;
        }

        .brand-tagline-label {
            font-family: 'Georgia', serif;
            font-size: 0.65rem;
            letter-spacing: 0.25em;
            text-transform: uppercase;
            color: var(--brand-primary);
            margin-bottom: 1.5rem;
        }

        .brand-headline {
            font-family: 'Georgia', serif;
            font-size: 2.75rem;
            line-height: 1.2;
            color: var(--text-primary);
            font-weight: 400;
            margin-bottom: 1.5rem;
        }

        .brand-headline em {
            font-style: italic;
            color: var(--brand-primary);
        }

        .brand-description {
            font-family: 'Georgia', serif;
            font-size: 0.95rem;
            line-height: 1.8;
            color: var(--text-secondary);
            max-width: 360px;
        }

        .brand-divider {
            width: 48px;
            height: 1px;
            background: var(--brand-primary);
            margin: 2rem 0;
            opacity: 0.6;
        }

        .brand-stats {
            display: flex;
            gap: 2.5rem;
        }

        .brand-stat-value {
            font-family: 'Georgia', serif;
            font-size: 1.5rem;
            color: var(--brand-primary);
            font-weight: 400;
            margin-bottom: 0.25rem;
        }

        .brand-stat-label {
            font-size: 0.7rem;
            letter-spacing: 0.15em;
            text-transform: uppercase;
            color: var(--text-muted);
        }

        .brand-footer {
            display: flex;
            align-items: center;
            gap: 1.5rem;
        }

        .brand-footer-link {
            font-size: 0.75rem;
            color: var(--text-muted);
            letter-spacing: 0.06em;
            text-decoration: none;
            cursor: pointer;
            transition: color 0.2s;
        }

        .brand-footer-link:hover {
            color: var(--brand-primary);
        }

        /* ── Right login panel ── */
        .login-panel {
            background: var(--surface-dark);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 3rem;
        }

        .login-card {
            width: 100%;
            max-width: 420px;
        }

        .login-header {
            margin-bottom: 2.5rem;
        }

        .login-greeting {
            font-size: 0.65rem;
            letter-spacing: 0.25em;
            text-transform: uppercase;
            color: var(--brand-primary);
            margin-bottom: 0.75rem;
        }

        .login-title {
            font-family: 'Georgia', serif;
            font-size: 2rem;
            color: var(--text-primary);
            font-weight: 400;
            line-height: 1.2;
            margin-bottom: 0.5rem;
        }

        .login-subtitle {
            font-size: 0.875rem;
            color: var(--text-secondary);
            line-height: 1.6;
        }

        /* ── Form fields ── */
        .field-group {
            margin-bottom: 1.5rem;
        }

        .field-label {
            display: block;
            font-size: 0.7rem;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            color: var(--text-secondary);
            margin-bottom: 0.6rem;
        }

        .field-wrapper {
            position: relative;
        }

        .field-icon {
            position: absolute;
            left: 1rem;
            top: 50%;
            transform: translateY(-50%);
            color: var(--text-muted);
            font-size: 0.875rem;
            pointer-events: none;
            z-index: 1;
        }

        /* Override PrimeNG input styles */
        :host ::ng-deep .enterprise-input.p-inputtext,
        :host ::ng-deep .enterprise-input {
            width: 100%;
            background: var(--surface-input) !important;
            border: 1px solid var(--surface-border) !important;
            border-radius: 6px !important;
            color: var(--text-primary) !important;
            font-size: 0.875rem !important;
            padding: 0.85rem 1rem 0.85rem 2.75rem !important;
            transition: border-color 0.2s, box-shadow 0.2s !important;
            font-family: 'Georgia', serif !important;
        }

        :host ::ng-deep .enterprise-input.p-inputtext:focus,
        :host ::ng-deep .enterprise-input:focus {
            border-color: var(--brand-primary) !important;
            box-shadow: 0 0 0 3px rgba(201, 169, 110, 0.1) !important;
            outline: none !important;
        }

        :host ::ng-deep .enterprise-input.p-inputtext::placeholder {
            color: var(--text-muted) !important;
        }

        /* Password field overrides */
        :host ::ng-deep .enterprise-password .p-password-input {
            width: 100%;
            background: var(--surface-input) !important;
            border: 1px solid var(--surface-border) !important;
            border-radius: 6px !important;
            color: var(--text-primary) !important;
            font-size: 0.875rem !important;
            padding: 0.85rem 3rem 0.85rem 2.75rem !important;
            transition: border-color 0.2s, box-shadow 0.2s !important;
            font-family: 'Georgia', serif !important;
        }

        :host ::ng-deep .enterprise-password .p-password-input:focus {
            border-color: var(--brand-primary) !important;
            box-shadow: 0 0 0 3px rgba(201, 169, 110, 0.1) !important;
            outline: none !important;
        }

        :host ::ng-deep .enterprise-password {
            width: 100% !important;
        }

        :host ::ng-deep .enterprise-password .p-password {
            width: 100% !important;
        }

        /* ── Form footer row ── */
        .form-options {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 2rem;
            margin-top: 0.25rem;
        }

        .remember-label {
            font-size: 0.8rem;
            color: var(--text-secondary);
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        :host ::ng-deep .enterprise-checkbox .p-checkbox-box {
            background: var(--surface-input) !important;
            border: 1px solid var(--surface-border) !important;
            border-radius: 3px !important;
            width: 16px !important;
            height: 16px !important;
        }

        :host ::ng-deep .enterprise-checkbox .p-checkbox-box.p-highlight {
            background: var(--brand-primary) !important;
            border-color: var(--brand-primary) !important;
        }

        .forgot-link {
            font-size: 0.78rem;
            color: var(--brand-primary);
            cursor: pointer;
            letter-spacing: 0.04em;
            text-decoration: none;
            transition: opacity 0.2s;
        }

        .forgot-link:hover {
            opacity: 0.75;
        }

        /* ── Sign In Button ── */
        .signin-btn {
            width: 100%;
            padding: 0.95rem;
            background: var(--brand-primary);
            border: none;
            border-radius: 6px;
            color: #0D0D0F;
            font-size: 0.78rem;
            letter-spacing: 0.2em;
            text-transform: uppercase;
            font-weight: 700;
            cursor: pointer;
            transition: background 0.2s, transform 0.15s;
            font-family: 'Georgia', serif;
        }

        .signin-btn:hover {
            background: var(--brand-primary-dark);
        }

        .signin-btn:active {
            transform: scale(0.99);
        }

        /* ── SSO / divider ── */
        .sso-divider {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin: 1.5rem 0;
        }

        .sso-divider-line {
            flex: 1;
            height: 1px;
            background: var(--surface-border);
        }

        .sso-divider-text {
            font-size: 0.7rem;
            color: var(--text-muted);
            letter-spacing: 0.12em;
            text-transform: uppercase;
            white-space: nowrap;
        }

        .sso-btn {
            width: 100%;
            padding: 0.85rem;
            background: transparent;
            border: 1px solid var(--surface-border);
            border-radius: 6px;
            color: var(--text-secondary);
            font-size: 0.8rem;
            letter-spacing: 0.08em;
            cursor: pointer;
            transition: border-color 0.2s, color 0.2s;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.6rem;
            font-family: 'Georgia', serif;
        }

        .sso-btn:hover {
            border-color: var(--surface-border-hover);
            color: var(--text-primary);
        }

        .sso-icon {
            width: 16px;
            height: 16px;
        }

        /* ── Bottom note ── */
        .login-footer {
            margin-top: 2rem;
            text-align: center;
        }

        .login-footer-text {
            font-size: 0.75rem;
            color: var(--text-muted);
            line-height: 1.6;
        }

        .login-footer-text a {
            color: var(--brand-primary);
            text-decoration: none;
            cursor: pointer;
        }

        /* ── Security badge ── */
        .security-badge {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.4rem;
            margin-top: 1.25rem;
            font-size: 0.7rem;
            color: var(--text-muted);
            letter-spacing: 0.06em;
        }

        .security-dot {
            width: 5px;
            height: 5px;
            border-radius: 50%;
            background: #2ecc71;
            opacity: 0.8;
        }

        /* ── Decorative corner ornament ── */
        .corner-ornament {
            position: absolute;
            top: 1.5rem;
            right: 1.5rem;
            width: 60px;
            height: 60px;
            opacity: 0.08;
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
            .enterprise-wrapper {
                grid-template-columns: 1fr;
            }
            .brand-panel {
                display: none;
            }
            .login-panel {
                padding: 2rem 1.5rem;
            }
        }
    `],
    template: `
        <app-floating-configurator />

        <div class="enterprise-wrapper">

            <!-- ══ LEFT: Brand Panel ══ -->
            <div class="brand-panel">
                <!-- Logo -->
                <div class="brand-logo">
                    <div class="brand-logo-mark">P</div>
                    <span class="brand-logo-text">Praseth</span>
                </div>

                <!-- Center content -->
                <div class="brand-center">
                    <div class="brand-tagline-label">Premium Apparel Solutions</div>
                    <h1 class="brand-headline">
                        Crafting <em>Excellence</em><br>
                        in Every Print
                    </h1>
                    <div class="brand-divider"></div>
                    <p class="brand-description">
                        Enterprise-grade production management for your
                        T-shirt printing operations. Manage orders, track
                        production, and delight your customers — all from
                        a single, powerful platform.
                    </p>

                    <div style="margin-top: 2.5rem;" class="brand-stats">
                        <div>
                            <div class="brand-stat-value">12K+</div>
                            <div class="brand-stat-label">Orders Monthly</div>
                        </div>
                        <div>
                            <div class="brand-stat-value">99.8%</div>
                            <div class="brand-stat-label">On-Time Rate</div>
                        </div>
                        <div>
                            <div class="brand-stat-value">4.9★</div>
                            <div class="brand-stat-label">Client Rating</div>
                        </div>
                    </div>
                </div>

                <!-- Footer links -->
                <div class="brand-footer">
                    <span class="brand-footer-link">Privacy Policy</span>
                    <span class="brand-footer-link">Terms of Service</span>
                    <span class="brand-footer-link">Support</span>
                </div>
            </div>

            <!-- ══ RIGHT: Login Panel ══ -->
            <div class="login-panel">
                <div class="login-card">

                    <!-- Header -->
                    <div class="login-header">
                        <div class="login-greeting">Secure Portal Access</div>
                        <h2 class="login-title">Welcome back</h2>
                        <p class="login-subtitle">
                            Sign in to your account to access the<br>
                            production management dashboard.
                        </p>
                    </div>

                    <!-- Email field -->
                    <div class="field-group">
                        <label class="field-label" for="email1">Email Address</label>
                        <div class="field-wrapper">
                            <span class="field-icon">✉</span>
                            <input
                                pInputText
                                id="email1"
                                type="email"
                                placeholder="you&#64;company.com"
                                class="enterprise-input"
                                [(ngModel)]="email"
                                autocomplete="email"
                            />
                        </div>
                    </div>

                    <!-- Password field -->
                    <div class="field-group">
                        <label class="field-label" for="password1">Password</label>
                        <div class="field-wrapper">
                            <span class="field-icon">🔒</span>
                            <p-password
                                id="password1"
                                [(ngModel)]="password"
                                placeholder="Enter your password"
                                [toggleMask]="true"
                                [fluid]="true"
                                [feedback]="false"
                                styleClass="enterprise-password"
                            ></p-password>
                        </div>
                    </div>

                    <!-- Options row -->
                    <div class="form-options">
                        <label class="remember-label">
                            <p-checkbox
                                [(ngModel)]="checked"
                                id="rememberme1"
                                binary
                                styleClass="enterprise-checkbox"
                            ></p-checkbox>
                            Keep me signed in
                        </label>
                        <span class="forgot-link">Forgot password?</span>
                    </div>

                    <!-- Primary CTA -->
                    <button class="signin-btn" routerLink="/" pRipple>
                        Sign In to Dashboard
                    </button>

                    <!-- SSO divider -->
                    <div class="sso-divider">
                        <div class="sso-divider-line"></div>
                        <span class="sso-divider-text">or continue with</span>
                        <div class="sso-divider-line"></div>
                    </div>

                    <!-- SSO Button -->
                    <button class="sso-btn">
                        <svg class="sso-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                        Sign in with Google Workspace
                    </button>

                    <!-- Footer -->
                    <div class="login-footer">
                        <p class="login-footer-text">
                            Don't have an account?
                            <a>Contact your administrator</a>
                        </p>
                    </div>

                    <!-- Security indicator -->
                    <div class="security-badge">
                        <div class="security-dot"></div>
                        <span>256-bit SSL encrypted &nbsp;·&nbsp; SOC 2 compliant</span>
                    </div>

                </div>
            </div>

        </div>
    `
})
export class Login {
    email: string = '';
    password: string = '';
    checked: boolean = false;
}