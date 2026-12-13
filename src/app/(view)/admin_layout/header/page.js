
'use client';

import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faBell,
    faCommentDots,
} from '@fortawesome/free-regular-svg-icons';
import {
    faCog,
    faGlobe,
} from '@fortawesome/free-solid-svg-icons';

import { FaBars, FaTasks } from 'react-icons/fa';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';

import './header.css';
import '../modal/fa.css';

export const dynamic = 'force-dynamic';

const AdminHeader = ({ toggleSidebar }) => {

    const [templateSettings, setTemplateSettings] = useState([]);

    // =========================================================
    // Load Template Settings
    // =========================================================
    useEffect(() => {
        fetch(`https://foundationapi.nexpabd.com/Admin/admin_panel_settings`)
            .then((response) => response.json())
            .then((data) => setTemplateSettings(data))
            .catch((error) => {
                console.error('Error loading template settings:', error);
            });
    }, []);

    const filteredCategories = templateSettings.filter(
        (category) => category.status === 1
    );

    // =========================================================
    // Company Setup
    // =========================================================

    


    // =========================================================
    // Bootstrap JS
    // =========================================================
    useEffect(() => {
        const loadScript = (src, integrity, crossOrigin) => {
            return new Promise((resolve, reject) => {

                // Prevent duplicate script
                const existingScript = document.querySelector(
                    `script[src="${src}"]`
                );

                if (existingScript) {
                    resolve();
                    return;
                }

                const script = document.createElement('script');

                script.src = src;
                script.integrity = integrity;
                script.crossOrigin = crossOrigin;
                script.defer = true;

                script.onload = resolve;
                script.onerror = reject;

                document.body.appendChild(script);
            });
        };

        const loadScripts = async () => {
            try {

                await loadScript(
                    'https://code.jquery.com/jquery-3.3.1.slim.min.js',
                    'sha384-q8i/X+965DzO0rT7abK41JStQIAqVgRVzpbzo5smXKp4YfRvH+8abtTE1Pi6jizo',
                    'anonymous'
                );

                await loadScript(
                    'https://stackpath.bootstrapcdn.com/bootstrap/4.1.0/js/bootstrap.min.js',
                    'sha384-uefMccjFJAIv6A+rW+L4AHf99KvxDjWSu1z9VI8SKNVmz4sk7buKt/6v9KI65qnm',
                    'anonymous'
                );

            } catch (error) {
                console.error('Error loading scripts:', error);
            }
        };

        loadScripts();
    }, []);

    return (
        <nav className="modern-admin-header">

            <div className="modern-header-inner">

                {/* =====================================================
                    LEFT SECTION
                ====================================================== */}
                <div className="modern-header-left">

                    {/* Mobile Sidebar Button */}
                    <button
                        type="button"
                        onClick={toggleSidebar}
                        id="sidebarCollapse"
                        className="modern-mobile-menu-btn"
                        aria-label="Toggle sidebar"
                    >
                        <FaTasks />
                    </button>


                    {/* Company Branding */}
                    <div
                        className="modern-company-brand"
                        onClick={toggleSidebar}
                    >

                        {/* <div className="modern-company-logo-wrapper">

                            {isLoading ? (

                                <div className="modern-logo-skeleton"></div>

                            ) : (

                                <img
                                    className="modern-company-logo"
                                    src={
                                        company?.crop_img
                                            ? `https://foundationapi.nexpabd.com/${company.crop_img}`
                                            : '/placeholder-logo.png'
                                    }
                                    alt={
                                        company?.company_name ||
                                        'Company Logo'
                                    }
                                />

                            )}

                        </div> */}


                        <div className="modern-company-info">

                            <h4 className="modern-company-name">
                                {'Business Software'}
                            </h4>

                            <div className="modern-company-subtitle">

                                <span className="modern-status-dot"></span>

                                <span>
                                    Business Software
                                </span>

                            </div>

                        </div>

                    </div>

                </div>


                {/* =====================================================
                    RIGHT SECTION
                ====================================================== */}
                <div className="modern-header-right">

                    {/* Desktop Actions */}
                    <div className="modern-header-actions d-none d-lg-flex">

                        {/* Notification */}
                        <button
                            type="button"
                            className="modern-header-icon-btn"
                            title="Notifications"
                        >
                            <FontAwesomeIcon icon={faBell} />

                            <span className="modern-notification-dot"></span>
                        </button>


                        {/* Messages */}
                        <button
                            type="button"
                            className="modern-header-icon-btn"
                            title="Messages"
                        >
                            <FontAwesomeIcon icon={faCommentDots} />
                        </button>


                        {/* Settings */}
                        <button
                            type="button"
                            className="modern-header-icon-btn"
                            title="Settings"
                        >
                            <FontAwesomeIcon icon={faCog} />
                        </button>


                        {/* Divider */}
                        <div className="modern-header-divider"></div>


                        {/* Website */}
                        <Link
                            href="/"
                            target="_blank"
                            className="modern-website-btn"
                        >
                            <FontAwesomeIcon icon={faGlobe} />

                            <span>
                                Website
                            </span>
                        </Link>

                    </div>


                    {/* Mobile Navbar Button */}
                    <button
                        className="modern-mobile-navbar-btn d-lg-none"
                        type="button"
                        data-toggle="collapse"
                        data-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <FaBars />
                    </button>

                </div>

            </div>


            {/* =========================================================
                MOBILE COLLAPSE MENU
            ========================================================== */}
            <div
                className="collapse modern-mobile-collapse"
                id="navbarSupportedContent"
            >

                <div className="modern-mobile-menu">

                    <Link
                        href="/"
                        target="_blank"
                        className="modern-mobile-website"
                    >
                        <span className="modern-mobile-menu-icon">
                            <FontAwesomeIcon icon={faGlobe} />
                        </span>

                        <span>
                            Visit Website
                        </span>

                        <span className="modern-mobile-arrow">
                            →
                        </span>
                    </Link>


                    <button
                        type="button"
                        className="modern-mobile-action"
                    >
                        <span className="modern-mobile-menu-icon">
                            <FontAwesomeIcon icon={faBell} />
                        </span>

                        <span>
                            Notifications
                        </span>

                        <span className="modern-mobile-count">
                            0
                        </span>
                    </button>


                    <button
                        type="button"
                        className="modern-mobile-action"
                    >
                        <span className="modern-mobile-menu-icon">
                            <FontAwesomeIcon icon={faCommentDots} />
                        </span>

                        <span>
                            Messages
                        </span>
                    </button>


                    <button
                        type="button"
                        className="modern-mobile-action"
                    >
                        <span className="modern-mobile-menu-icon">
                            <FontAwesomeIcon icon={faCog} />
                        </span>

                        <span>
                            Settings
                        </span>
                    </button>

                </div>

            </div>

        </nav>
    );
};

export default AdminHeader;





