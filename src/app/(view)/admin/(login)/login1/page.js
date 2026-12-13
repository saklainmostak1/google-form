
'use client'

import { useSearchParams } from 'next/navigation';
export const dynamic = 'force-dynamic';

import '../../../../globals.css'
import { Image } from 'react-bootstrap';
import { Toaster } from 'react-hot-toast';
import handleLogin from '../auth';
import { useQuery } from '@tanstack/react-query';
import img from './dfg.jpg'
import { useState } from 'react';

const Login1 = () => {

    const [showPassword, setShowPassword] = useState(false);

   

    return (
        <div className="modern-login-page">

            {/* =====================================================
                BACKGROUND EFFECTS
            ====================================================== */}

            <div className="bg-orb orb-one"></div>
            <div className="bg-orb orb-two"></div>
            <div className="bg-orb orb-three"></div>

            <div className="background-grid"></div>

            {/* =====================================================
                MAIN CONTENT
            ====================================================== */}

            <div className="container-fluid login-container">

                <div className="row justify-content-center align-items-center">

                    <div className="col-12 col-sm-10 col-md-7 col-lg-5 col-xl-4">

                        {/* =================================================
                            BRANDING
                        ================================================== */}

                        <div className="brand-section">

                            <div className="logo-wrapper">

                                <div className="logo-glow"></div>

                                <div className="logo-box">

                                  <img src={img.src} alt="" style={{height:"85px", width:"80px"}} />

                                </div>

                            </div>

                          

                            <div className="company-line"></div>

                            <p className="company-description">
                                Business Management System
                            </p>

                        </div>


                        {/* =================================================
                            LOGIN CARD
                        ================================================== */}

                        <div className="login-card">

                            {/* Card Top Glow */}
                            <div className="card-top-glow"></div>

                            <div className="card-content">

                                {/* =================================================
                                    LOGIN TITLE
                                ================================================== */}

                                <div className="login-header">

                                    <div className="login-icon">

                                        <span>🔐</span>

                                    </div>

                                    <h2>
                                        Welcome Back!
                                    </h2>

                                    <p>
                                        Sign in to continue to your account
                                    </p>

                                </div>


                                {/* =================================================
                                    LOGIN FORM
                                ================================================== */}

                                <form onSubmit={handleLogin}>

                                    {/* EMAIL / MOBILE */}

                                    <div className="input-group-modern">

                                        <label>
                                            Email or Mobile
                                        </label>

                                        <div className="input-wrapper">

                                            <span className="input-icon">
                                                ✉
                                            </span>

                                            <input
                                                required
                                                type="text"
                                                name="email"
                                                placeholder="Enter Email or Mobile"
                                                className="modern-input"
                                            />

                                        </div>

                                    </div>


                                    {/* PASSWORD */}

                                    <div className="input-group-modern">

                                        <label>
                                            Password
                                        </label>

                                        <div className="input-wrapper">

                                            <span className="input-icon">
                                                🔒
                                            </span>

                                            <input
                                                required
                                                placeholder="Enter your password"
                                                type={
                                                    showPassword
                                                        ? "text"
                                                        : "password"
                                                }
                                                name="password"
                                                className="modern-input password-input"
                                            />

                                            <span
                                                className="password-toggle"
                                                onClick={() =>
                                                    setShowPassword(!showPassword)
                                                }
                                            >
                                                {showPassword
                                                    ? "👁️"
                                                    : "👁️‍🗨️"
                                                }
                                            </span>

                                        </div>

                                    </div>


                                    {/* =================================================
                                        LOGIN BUTTON
                                    ================================================== */}

                                    <button
                                        type="submit"
                                        className="modern-login-button"
                                    >

                                        <span>
                                            Login
                                        </span>

                                        <span className="button-arrow">
                                            →
                                        </span>

                                    </button>

                                </form>


                                {/* =================================================
                                    SECURITY TEXT
                                ================================================== */}

                                <div className="security-text">

                                    <span>
                                        🔒
                                    </span>

                                    <span>
                                        Your connection is secure
                                    </span>

                                </div>

                            </div>

                        </div>


                        {/* =================================================
                            FOOTER
                        ================================================== */}

                        <div className="login-footer">

                            © {new Date().getFullYear()}{" "}
                            

                        </div>

                    </div>

                </div>

            </div>


            <Toaster />


            {/* =========================================================
                CSS
            ========================================================== */}

            <style jsx>{`

                * {
                    box-sizing: border-box;
                }

                .modern-login-page {
                    min-height: 100vh;
                    width: 100%;
                    position: relative;
                    overflow: hidden;

                    display: flex;
                    align-items: center;
                    justify-content: center;

                    background:
                        radial-gradient(
                            circle at 15% 20%,
                            rgba(255, 80, 80, 0.40),
                            transparent 28%
                        ),
                        radial-gradient(
                            circle at 85% 15%,
                            rgba(255, 180, 70, 0.30),
                            transparent 25%
                        ),
                        radial-gradient(
                            circle at 80% 85%,
                            rgba(255, 60, 120, 0.30),
                            transparent 30%
                        ),
                        linear-gradient(
                            135deg,
                            #5b0712 0%,
                            #9d1025 35%,
                            #d92945 65%,
                            #690918 100%
                        );

                    padding: 35px 15px;
                }


                /* =====================================================
                    BACKGROUND ORBS
                ====================================================== */

                .bg-orb {
                    position: absolute;
                    border-radius: 50%;
                    filter: blur(2px);
                    pointer-events: none;
                }

                .orb-one {
                    width: 420px;
                    height: 420px;

                    top: -180px;
                    left: -150px;

                    background:
                        radial-gradient(
                            circle,
                            rgba(255, 255, 255, 0.20),
                            transparent 65%
                        );

                    animation: floatOne 8s ease-in-out infinite;
                }

                .orb-two {
                    width: 500px;
                    height: 500px;

                    right: -220px;
                    bottom: -250px;

                    background:
                        radial-gradient(
                            circle,
                            rgba(255, 255, 255, 0.16),
                            transparent 65%
                        );

                    animation: floatTwo 10s ease-in-out infinite;
                }

                .orb-three {
                    width: 180px;
                    height: 180px;

                    right: 15%;
                    top: 12%;

                    background:
                        radial-gradient(
                            circle,
                            rgba(255, 220, 150, 0.18),
                            transparent 65%
                        );

                    animation: floatThree 6s ease-in-out infinite;
                }


                /* =====================================================
                    BACKGROUND GRID
                ====================================================== */

                .background-grid {
                    position: absolute;
                    inset: 0;

                    background-image:
                        linear-gradient(
                            rgba(255,255,255,0.035) 1px,
                            transparent 1px
                        ),
                        linear-gradient(
                            90deg,
                            rgba(255,255,255,0.035) 1px,
                            transparent 1px
                        );

                    background-size: 40px 40px;

                    mask-image:
                        linear-gradient(
                            to bottom,
                            black,
                            transparent
                        );

                    pointer-events: none;
                }


                /* =====================================================
                    CONTAINER
                ====================================================== */

                .login-container {
                    position: relative;
                    z-index: 5;
                }


                /* =====================================================
                    BRAND SECTION
                ====================================================== */

                .brand-section {
                    text-align: center;
                    color: #fff;

                    margin-bottom: 25px;

                    animation:
                        fadeDown
                        0.8s
                        ease
                        both;
                }


                /* =====================================================
                    LOGO
                ====================================================== */

                .logo-wrapper {
                    position: relative;

                    width: 100px;
                    height: 100px;

                    margin: 0 auto 18px;
                }

                .logo-glow {
                    position: absolute;

                    width: 100%;
                    height: 100%;

                    border-radius: 30px;

                    background: rgba(255,255,255,0.5);

                    filter: blur(22px);

                    opacity: 0.45;
                }

                .logo-box {
                    position: relative;

                    width: 100px;
                    height: 100px;

                    display: flex;
                    align-items: center;
                    justify-content: center;

                    padding: 10px;

                    border-radius: 28px;

                    background:
                        linear-gradient(
                            145deg,
                            rgba(255,255,255,0.98),
                            rgba(255,255,255,0.82)
                        );

                    border: 1px solid
                        rgba(255,255,255,0.8);

                    box-shadow:
                        0 20px 50px
                        rgba(0,0,0,0.25),
                        inset 0 1px 0
                        rgba(255,255,255,1);
                }

                .company-logo {
                    width: 100%;
                    height: 100%;

                    object-fit: contain;

                    border-radius: 20px;
                }


                /* =====================================================
                    COMPANY NAME
                ====================================================== */

                .company-name {
                    margin: 0;

                    color: #fff;

                    font-size: 27px;

                    font-weight: 800;

                    letter-spacing: -0.5px;

                    text-shadow:
                        0 3px 15px
                        rgba(0,0,0,0.20);
                }

                .company-line {
                    width: 55px;
                    height: 3px;

                    margin: 10px auto;

                    border-radius: 10px;

                    background:
                        rgba(255,255,255,0.9);
                }

                .company-description {
                    margin: 0;

                    color:
                        rgba(255,255,255,0.82);

                    font-size: 13px;

                    letter-spacing: 0.4px;
                }


                /* =====================================================
                    LOGIN CARD
                ====================================================== */

                .login-card {
                    position: relative;

                    overflow: hidden;

                    border-radius: 26px;

                    background:
                        rgba(255,255,255,0.96);

                    border:
                        1px solid
                        rgba(255,255,255,0.75);

                    box-shadow:
                        0 30px 80px
                        rgba(38,0,8,0.35),
                        0 10px 30px
                        rgba(0,0,0,0.12);

                    animation:
                        fadeUp
                        0.8s
                        0.1s
                        ease
                        both;
                }


                .card-top-glow {
                    position: absolute;

                    top: 0;
                    left: 0;
                    right: 0;

                    height: 5px;

                    background:
                        linear-gradient(
                            90deg,
                            #ff5268,
                            #ff9a5c,
                            #ff5268
                        );
                }


                .card-content {
                    padding: 38px 36px 30px;
                }


                /* =====================================================
                    LOGIN HEADER
                ====================================================== */

                .login-header {
                    text-align: center;

                    margin-bottom: 30px;
                }

                .login-icon {
                    width: 54px;
                    height: 54px;

                    margin:
                        0 auto 15px;

                    display: flex;
                    align-items: center;
                    justify-content: center;

                    border-radius: 17px;

                    background:
                        linear-gradient(
                            135deg,
                            #ffe5e8,
                            #fff1e5
                        );

                    box-shadow:
                        0 8px 20px
                        rgba(220,53,69,0.10);
                }

                .login-icon span {
                    font-size: 23px;
                }

                .login-header h2 {
                    margin: 0;

                    color: #252525;

                    font-size: 24px;

                    font-weight: 750;
                }

                .login-header p {
                    margin: 7px 0 0;

                    color: #929292;

                    font-size: 13px;
                }


                /* =====================================================
                    INPUT
                ====================================================== */

                .input-group-modern {
                    margin-bottom: 19px;
                }

                .input-group-modern label {
                    display: block;

                    margin-bottom: 8px;

                    color: #3f3f3f;

                    font-size: 13px;

                    font-weight: 650;
                }

                .input-wrapper {
                    position: relative;
                }

                .input-icon {
                    position: absolute;

                    left: 15px;
                    top: 50%;

                    transform:
                        translateY(-50%);

                    z-index: 2;

                    color: #999;

                    font-size: 16px;

                    transition: 0.2s;
                }

                .modern-input {
                    width: 100%;

                    height: 51px;

                    border-radius: 13px;

                    border:
                        1px solid #e5e5e5;

                    background: #fafafa;

                    padding:
                        0 15px 0 45px;

                    color: #292929;

                    font-size: 14px;

                    outline: none;

                    transition:
                        border 0.2s,
                        background 0.2s,
                        box-shadow 0.2s;
                }

                .modern-input::placeholder {
                    color: #aaa;
                }

                .modern-input:focus {
                    background: #fff;

                    border-color:
                        #e14a5b;

                    box-shadow:
                        0 0 0 4px
                        rgba(220,53,69,0.09);
                }

                .input-wrapper:focus-within
                .input-icon {
                    color: #dc3545;
                }

                .password-input {
                    padding-right: 48px;
                }

                .password-toggle {
                    position: absolute;

                    right: 15px;
                    top: 50%;

                    transform:
                        translateY(-50%);

                    cursor: pointer;

                    font-size: 17px;

                    user-select: none;

                    opacity: 0.75;

                    transition: 0.2s;
                }

                .password-toggle:hover {
                    opacity: 1;

                    transform:
                        translateY(-50%)
                        scale(1.08);
                }


                /* =====================================================
                    LOGIN BUTTON
                ====================================================== */

                .modern-login-button {
                    width: 100%;

                    height: 52px;

                    margin-top: 10px;

                    border: none;

                    border-radius: 13px;

                    cursor: pointer;

                    display: flex;
                    align-items: center;
                    justify-content: center;

                    gap: 10px;

                    color: #fff;

                    font-size: 15px;

                    font-weight: 700;

                    background:
                        linear-gradient(
                            135deg,
                            #c91f39,
                            #e83e55,
                            #b91430
                        );

                    box-shadow:
                        0 10px 25px
                        rgba(201,31,57,0.28);

                    transition:
                        transform 0.2s,
                        box-shadow 0.2s;
                }

                .modern-login-button:hover {
                    transform:
                        translateY(-2px);

                    box-shadow:
                        0 14px 30px
                        rgba(201,31,57,0.38);
                }

                .modern-login-button:active {
                    transform:
                        translateY(0);
                }

                .button-arrow {
                    font-size: 20px;

                    transition:
                        transform 0.2s;
                }

                .modern-login-button:hover
                .button-arrow {
                    transform:
                        translateX(4px);
                }


                /* =====================================================
                    SECURITY
                ====================================================== */

                .security-text {
                    display: flex;

                    justify-content: center;
                    align-items: center;

                    gap: 6px;

                    margin-top: 23px;

                    color: #999;

                    font-size: 11px;
                }


                /* =====================================================
                    FOOTER
                ====================================================== */

                .login-footer {
                    text-align: center;

                    margin-top: 20px;

                    color:
                        rgba(255,255,255,0.70);

                    font-size: 11px;

                    animation:
                        fadeUp
                        1s
                        ease
                        both;
                }


                /* =====================================================
                    ANIMATIONS
                ====================================================== */

                @keyframes fadeUp {

                    from {
                        opacity: 0;
                        transform:
                            translateY(30px);
                    }

                    to {
                        opacity: 1;
                        transform:
                            translateY(0);
                    }

                }

                @keyframes fadeDown {

                    from {
                        opacity: 0;
                        transform:
                            translateY(-25px);
                    }

                    to {
                        opacity: 1;
                        transform:
                            translateY(0);
                    }

                }

                @keyframes floatOne {

                    0%,
                    100% {
                        transform:
                            translate(0,0);
                    }

                    50% {
                        transform:
                            translate(30px,25px);
                    }

                }

                @keyframes floatTwo {

                    0%,
                    100% {
                        transform:
                            translate(0,0);
                    }

                    50% {
                        transform:
                            translate(-25px,-30px);
                    }

                }

                @keyframes floatThree {

                    0%,
                    100% {
                        transform:
                            translateY(0);
                    }

                    50% {
                        transform:
                            translateY(25px);
                    }

                }


                /* =====================================================
                    TABLET
                ====================================================== */

                @media (max-width: 768px) {

                    .modern-login-page {
                        padding:
                            25px 15px;
                    }

                    .company-name {
                        font-size: 24px;
                    }

                }


                /* =====================================================
                    MOBILE
                ====================================================== */

                @media (max-width: 576px) {

                    .modern-login-page {
                        padding:
                            22px 13px;
                    }

                    .logo-wrapper,
                    .logo-box {
                        width: 82px;
                        height: 82px;
                    }

                    .logo-box {
                        border-radius: 23px;
                    }

                    .company-name {
                        font-size: 21px;
                    }

                    .company-description {
                        font-size: 12px;
                    }

                    .login-card {
                        border-radius: 21px;
                    }

                    .card-content {
                        padding:
                            30px 21px 25px;
                    }

                    .login-header {
                        margin-bottom: 25px;
                    }

                    .login-header h2 {
                        font-size: 21px;
                    }

                    .modern-input {
                        height: 49px;
                    }

                    .modern-login-button {
                        height: 50px;
                    }

                }

            `}</style>

        </div>
    );
};

export default Login1;

