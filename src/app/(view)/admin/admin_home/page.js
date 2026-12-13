"use client";

import React, { useEffect, useState } from "react";
import {
    faArrowUp,
    faBlog,
    faCalendarAlt,
    faChalkboardTeacher,
    faCheckCircle,
    faClock,
    faComments,
    faEnvelope,
    faFileAlt,
    faList,
    faPlus,
    faProjectDiagram,
    faUserGraduate,
    faUserTie,
    faUsers,
    faWrench,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
} from "recharts";

import { useQuery } from "@tanstack/react-query";
import ContentLoader from "react-content-loader";


// =========================================================
// Dashboard Component
// =========================================================
function AdminHome({ props }) {
    const [loading, setLoading] = useState(true);

    // =========================================================
    // Blog List
    // =========================================================
    const { data: blog_list = [] } = useQuery({
        queryKey: ["blog_list"],
        queryFn: async () => {
            const res = await fetch(
                "https://foundationapi.nexpabd.com/Admin/blog/blog_list"
            );

            if (!res.ok) {
                throw new Error("Failed to fetch blog list");
            }

            return await res.json();
        },
    });

    // =========================================================
    // All Users
    // =========================================================
    const { data: allUser = [] } = useQuery({
        queryKey: ["allUser"],
        queryFn: async () => {
            const res = await fetch(
                "https://foundationapi.nexpabd.com/user/allUser"
            );

            if (!res.ok) {
                throw new Error("Failed to fetch users");
            }

            return await res.json();
        },
    });

    // =========================================================
    // Technical Team
    // =========================================================
    const { data: technical_team = [] } = useQuery({
        queryKey: ["technical_team"],
        queryFn: async () => {
            const res = await fetch(
                "https://foundationapi.nexpabd.com/Admin/services/services_list"
            );

            if (!res.ok) {
                throw new Error("Failed to fetch technical team");
            }

            return await res.json();
        },
    });

    // =========================================================
    // Services
    // =========================================================
    const { data: services = [] } = useQuery({
        queryKey: ["services"],
        queryFn: async () => {
            const res = await fetch(
                "https://foundationapi.nexpabd.com/Admin/services/services_list"
            );

            if (!res.ok) {
                throw new Error("Failed to fetch services");
            }

            return await res.json();
        },
    });

    // =========================================================
    // Loading
    // =========================================================
    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 500);

        return () => clearTimeout(timer);
    }, []);


    // =========================================================
    // Static Chart Data
    // =========================================================
    const chartData = [
        {
            name: "Jan",
            users: 400,
            visitors: 240,
            services: 120,
        },
        {
            name: "Feb",
            users: 520,
            visitors: 310,
            services: 150,
        },
        {
            name: "Mar",
            users: 620,
            visitors: 380,
            services: 180,
        },
        {
            name: "Apr",
            users: 580,
            visitors: 420,
            services: 210,
        },
        {
            name: "May",
            users: 760,
            visitors: 510,
            services: 250,
        },
        {
            name: "Jun",
            users: 820,
            visitors: 590,
            services: 280,
        },
        {
            name: "Jul",
            users: 940,
            visitors: 680,
            services: 320,
        },
        {
            name: "Aug",
            users: 1080,
            visitors: 750,
            services: 380,
        },
    ];


    // =========================================================
    // Pie Chart Data
    // =========================================================
    const pieData = [
        {
            name: "Users",
            value: allUser.length || 40,
        },
        {
            name: "Team",
            value: technical_team.length || 20,
        },
        {
            name: "Services",
            value: services.length || 30,
        },
        {
            name: "Blogs",
            value: blog_list.length || 10,
        },
    ];


    // =========================================================
    // Recent Activity Static Data
    // =========================================================
    const activities = [
        {
            icon: faUserTie,
            title: "New user registered",
            description: "A new user has joined the platform.",
            time: "5 minutes ago",
        },
        {
            icon: faChalkboardTeacher,
            title: "New service added",
            description: "A new service has been added successfully.",
            time: "20 minutes ago",
        },
        {
            icon: faBlog,
            title: "New blog published",
            description: "A new blog post has been published.",
            time: "1 hour ago",
        },
        {
            icon: faCheckCircle,
            title: "System update completed",
            description: "All system services are running normally.",
            time: "2 hours ago",
        },
    ];


    // =========================================================
    // Quick Statistics
    // =========================================================
    const quickStats = [
        {
            title: "Active Users",
            value: "84%",
            icon: faUsers,
        },
        {
            title: "Completed Projects",
            value: "76%",
            icon: faProjectDiagram,
        },
        {
            title: "Customer Satisfaction",
            value: "92%",
            icon: faCheckCircle,
        },
        {
            title: "System Health",
            value: "98%",
            icon: faWrench,
        },
    ];


    // =========================================================
    // Loading Skeleton
    // =========================================================
    if (loading) {
        return (
            <div
                style={{
                    width: "100%",
                    minHeight: "850px",
                    padding: "25px",
                }}
            >
                <ContentLoader
                    width="100%"
                    height={850}
                    viewBox="0 0 1100 850"
                    backgroundColor="#eaeced"
                    foregroundColor="#ffffff"
                    {...props}
                >
                    {/* Header */}
                    <rect
                        x="20"
                        y="20"
                        rx="8"
                        ry="8"
                        width="500"
                        height="40"
                    />

                    {/* Cards */}
                    <rect
                        x="20"
                        y="90"
                        rx="12"
                        ry="12"
                        width="250"
                        height="130"
                    />

                    <rect
                        x="290"
                        y="90"
                        rx="12"
                        ry="12"
                        width="250"
                        height="130"
                    />

                    <rect
                        x="560"
                        y="90"
                        rx="12"
                        ry="12"
                        width="250"
                        height="130"
                    />

                    <rect
                        x="830"
                        y="90"
                        rx="12"
                        ry="12"
                        width="250"
                        height="130"
                    />

                    {/* Charts */}
                    <rect
                        x="20"
                        y="250"
                        rx="12"
                        ry="12"
                        width="700"
                        height="350"
                    />

                    <rect
                        x="740"
                        y="250"
                        rx="12"
                        ry="12"
                        width="340"
                        height="350"
                    />

                    {/* Bottom */}
                    <rect
                        x="20"
                        y="630"
                        rx="12"
                        ry="12"
                        width="520"
                        height="180"
                    />

                    <rect
                        x="560"
                        y="630"
                        rx="12"
                        ry="12"
                        width="520"
                        height="180"
                    />
                </ContentLoader>
            </div>
        );
    }


    // =========================================================
    // Render
    // =========================================================
    return (
        <div className="container-fluid admin-dashboard">

            {/* =====================================================
                Custom Dashboard CSS
            ===================================================== */}
            <style jsx>{`
                .admin-dashboard {
                    background: #f6f8fc;
                    min-height: 100vh;
                    padding: 25px;
                }

                .dashboard-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 25px;
                }

                .dashboard-title {
                    font-size: 27px;
                    font-weight: 700;
                    color: #202733;
                    margin: 0;
                }

                .dashboard-subtitle {
                    color: #8a94a6;
                    font-size: 14px;
                    margin-top: 5px;
                    margin-bottom: 0;
                }

                .date-box {
                    background: #fff;
                    border: 1px solid #edf0f5;
                    border-radius: 10px;
                    padding: 10px 15px;
                    color: #6c757d;
                    font-size: 14px;
                    box-shadow: 0 3px 15px rgba(0, 0, 0, 0.03);
                }

                .stat-card {
                    position: relative;
                    overflow: hidden;
                    border: 0;
                    border-radius: 16px;
                    min-height: 145px;
                    box-shadow: 0 5px 25px rgba(30, 42, 70, 0.07);
                    transition: all 0.3s ease;
                }

                .stat-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 10px 30px rgba(30, 42, 70, 0.12);
                }

                .stat-card::after {
                    content: "";
                    position: absolute;
                    width: 100px;
                    height: 100px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.10);
                    right: -30px;
                    top: -30px;
                }

                .stat-card::before {
                    content: "";
                    position: absolute;
                    width: 80px;
                    height: 80px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.08);
                    right: 25px;
                    bottom: -45px;
                }

                .card-green {
                    background: linear-gradient(
                        135deg,
                        #20bf6b,
                        #0fb95b
                    );
                }

                .card-blue {
                    background: linear-gradient(
                        135deg,
                        #3867d6,
                        #2f80ed
                    );
                }

                .card-orange {
                    background: linear-gradient(
                        135deg,
                        #f2994a,
                        #f2c94c
                    );
                }

                .card-red {
                    background: linear-gradient(
                        135deg,
                        #eb5757,
                        #ff6b6b
                    );
                }

                .stat-icon {
                    width: 55px;
                    height: 55px;
                    border-radius: 14px;
                    background: rgba(255, 255, 255, 0.18);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #fff;
                    font-size: 23px;
                }

                .stat-number {
                    color: #fff;
                    font-size: 29px;
                    font-weight: 700;
                    margin: 0;
                    line-height: 1;
                }

                .stat-title {
                    color: rgba(255, 255, 255, 0.88);
                    font-size: 13px;
                    margin: 8px 0 0;
                }

                .stat-growth {
                    color: #fff;
                    font-size: 11px;
                    margin-top: 8px;
                }

                .dashboard-panel {
                    background: #fff;
                    border-radius: 16px;
                    border: 0;
                    box-shadow: 0 5px 25px rgba(30, 42, 70, 0.06);
                    overflow: hidden;
                    height: 100%;
                }

                .panel-header {
                    padding: 20px 22px 10px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .panel-title {
                    font-size: 17px;
                    font-weight: 700;
                    color: #202733;
                    margin: 0;
                }

                .panel-subtitle {
                    color: #98a2b3;
                    font-size: 12px;
                    margin-top: 4px;
                }

                .panel-body {
                    padding: 10px 20px 20px;
                }

                .chart-wrapper {
                    width: 100%;
                    height: 350px;
                }

                .small-chart-wrapper {
                    width: 100%;
                    height: 350px;
                }

                .activity-item {
                    display: flex;
                    align-items: flex-start;
                    padding: 14px 0;
                    border-bottom: 1px solid #f1f3f7;
                }

                .activity-item:last-child {
                    border-bottom: 0;
                }

                .activity-icon {
                    width: 42px;
                    height: 42px;
                    min-width: 42px;
                    border-radius: 12px;
                    background: #f0f4ff;
                    color: #3867d6;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-right: 12px;
                }

                .activity-title {
                    font-size: 14px;
                    font-weight: 600;
                    color: #303846;
                    margin: 0 0 4px;
                }

                .activity-description {
                    font-size: 12px;
                    color: #98a2b3;
                    margin: 0;
                    line-height: 1.5;
                }

                .activity-time {
                    font-size: 10px;
                    color: #b0b7c3;
                    margin-top: 4px;
                }

                .quick-stat {
                    padding: 17px;
                    border-radius: 14px;
                    background: #f8faff;
                    border: 1px solid #eef2f8;
                    margin-bottom: 15px;
                }

                .quick-stat:last-child {
                    margin-bottom: 0;
                }

                .quick-icon {
                    width: 38px;
                    height: 38px;
                    border-radius: 10px;
                    background: #fff;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #3867d6;
                    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
                }

                .quick-title {
                    font-size: 12px;
                    color: #8b95a5;
                    margin: 0;
                }

                .quick-value {
                    font-size: 17px;
                    font-weight: 700;
                    color: #252d3a;
                    margin: 2px 0 0;
                }

                .progress {
                    height: 6px;
                    background: #e9edf4;
                    border-radius: 10px;
                    margin-top: 10px;
                }

                .progress-bar {
                    border-radius: 10px;
                }

                .welcome-box {
                    background: linear-gradient(
                        135deg,
                        #202a44,
                        #34466f
                    );
                    border-radius: 16px;
                    padding: 25px;
                    color: #fff;
                    position: relative;
                    overflow: hidden;
                    min-height: 145px;
                }

                .welcome-box::after {
                    content: "";
                    position: absolute;
                    width: 180px;
                    height: 180px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.05);
                    right: -60px;
                    top: -70px;
                }

                .welcome-box h4 {
                    font-weight: 700;
                    margin-bottom: 7px;
                }

                .welcome-box p {
                    color: rgba(255, 255, 255, 0.7);
                    font-size: 13px;
                    max-width: 600px;
                    margin-bottom: 18px;
                }

                .dashboard-btn {
                    display: inline-flex;
                    align-items: center;
                    background: rgba(255, 255, 255, 0.12);
                    color: #fff;
                    border: 1px solid rgba(255, 255, 255, 0.15);
                    padding: 8px 13px;
                    border-radius: 8px;
                    font-size: 12px;
                    text-decoration: none;
                }

                .dashboard-btn svg {
                    margin-right: 7px;
                }

                .mini-info-card {
                    background: #fff;
                    border-radius: 14px;
                    padding: 18px;
                    border: 1px solid #eef1f6;
                    height: 100%;
                }

                .mini-icon {
                    width: 42px;
                    height: 42px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    border-radius: 11px;
                    background: #f1f5ff;
                    color: #3867d6;
                    margin-bottom: 12px;
                }

                .mini-title {
                    font-size: 12px;
                    color: #8a94a6;
                    margin-bottom: 5px;
                }

                .mini-number {
                    font-size: 22px;
                    font-weight: 700;
                    color: #202733;
                    margin: 0;
                }

                @media (max-width: 991px) {
                    .admin-dashboard {
                        padding: 15px;
                    }

                    .dashboard-header {
                        align-items: flex-start;
                        flex-direction: column;
                    }

                    .date-box {
                        margin-top: 12px;
                    }

                    .chart-wrapper,
                    .small-chart-wrapper {
                        height: 300px;
                    }
                }

                @media (max-width: 575px) {
                    .dashboard-title {
                        font-size: 22px;
                    }

                    .chart-wrapper,
                    .small-chart-wrapper {
                        height: 270px;
                    }

                    .stat-card {
                        min-height: 125px;
                    }

                    .panel-header {
                        padding: 16px 15px 5px;
                    }

                    .panel-body {
                        padding: 8px 10px 15px;
                    }
                }
            `}</style>


            {/* =====================================================
                Dashboard Header
            ===================================================== */}
            <div className="dashboard-header">

                <div>
                    <h1 className="dashboard-title">
                        Dashboard Overview
                    </h1>

                    <p className="dashboard-subtitle">
                        Welcome back! Here's what's happening with your
                        platform today.
                    </p>
                </div>

                <div className="date-box">
                    <FontAwesomeIcon
                        icon={faCalendarAlt}
                        className="mr-2"
                    />

                    {new Date().toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                    })}
                </div>

            </div>


            {/* =====================================================
                Welcome Section
            ===================================================== */}
            <div className="row mb-4">

                <div className="col-12">

                    <div className="welcome-box">

                        <h4>
                            Welcome to Admin Dashboard 👋
                        </h4>

                        <p>
                            Manage users, services, technical team,
                            blogs and monitor your platform activity
                            from one place.
                        </p>

                        <span className="dashboard-btn">
                            <FontAwesomeIcon icon={faArrowUp} />
                            Dashboard is running smoothly
                        </span>

                    </div>

                </div>

            </div>


            {/* =====================================================
                Statistic Cards
            ===================================================== */}
            <div className="row">

                {/* Total Users */}
                <div className="col-xl-3 col-lg-6 col-md-6 mb-4">

                    <div className="stat-card card-green">

                        <div className="card-body p-4">

                            <div className="d-flex justify-content-between align-items-start">

                                <div>

                                    <p className="stat-title">
                                        Total Users
                                    </p>

                                    <h2 className="stat-number mt-2">
                                        {allUser.length}
                                    </h2>

                                    <div className="stat-growth">
                                        <FontAwesomeIcon
                                            icon={faArrowUp}
                                            className="mr-1"
                                        />
                                        12.5% this month
                                    </div>

                                </div>

                                <div className="stat-icon">
                                    <FontAwesomeIcon
                                        icon={faUserTie}
                                    />
                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* Team */}
                <div className="col-xl-3 col-lg-6 col-md-6 mb-4">

                    <div className="stat-card card-blue">

                        <div className="card-body p-4">

                            <div className="d-flex justify-content-between align-items-start">

                                <div>

                                    <p className="stat-title">
                                        Total Team Member
                                    </p>

                                    <h2 className="stat-number mt-2">
                                        {technical_team.length}
                                    </h2>

                                    <div className="stat-growth">
                                        <FontAwesomeIcon
                                            icon={faArrowUp}
                                            className="mr-1"
                                        />
                                        8.2% this month
                                    </div>

                                </div>

                                <div className="stat-icon">
                                    <FontAwesomeIcon
                                        icon={faUserGraduate}
                                    />
                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* Services */}
                <div className="col-xl-3 col-lg-6 col-md-6 mb-4">

                    <div className="stat-card card-orange">

                        <div className="card-body p-4">

                            <div className="d-flex justify-content-between align-items-start">

                                <div>

                                    <p className="stat-title">
                                        Total Services
                                    </p>

                                    <h2 className="stat-number mt-2">
                                        {services.length}
                                    </h2>

                                    <div className="stat-growth">
                                        <FontAwesomeIcon
                                            icon={faArrowUp}
                                            className="mr-1"
                                        />
                                        15.4% this month
                                    </div>

                                </div>

                                <div className="stat-icon">
                                    <FontAwesomeIcon
                                        icon={faChalkboardTeacher}
                                    />
                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* Blog */}
                <div className="col-xl-3 col-lg-6 col-md-6 mb-4">

                    <div className="stat-card card-red">

                        <div className="card-body p-4">

                            <div className="d-flex justify-content-between align-items-start">

                                <div>

                                    <p className="stat-title">
                                        Total Blog
                                    </p>

                                    <h2 className="stat-number mt-2">
                                        {blog_list.length}
                                    </h2>

                                    <div className="stat-growth">
                                        <FontAwesomeIcon
                                            icon={faArrowUp}
                                            className="mr-1"
                                        />
                                        6.8% this month
                                    </div>

                                </div>

                                <div className="stat-icon">
                                    <FontAwesomeIcon
                                        icon={faBlog}
                                    />
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>


            {/* =====================================================
                Charts Section
            ===================================================== */}
            <div className="row mb-4">

                {/* Bar Chart */}
                <div className="col-xl-8 col-lg-7 mb-4">

                    <div className="dashboard-panel">

                        <div className="panel-header">

                            <div>
                                <h5 className="panel-title">
                                    Platform Statistics
                                </h5>

                                <div className="panel-subtitle">
                                    Monthly users, visitors and services
                                </div>
                            </div>

                            <FontAwesomeIcon
                                icon={faChartIcon}
                            />

                        </div>

                        <div className="panel-body">

                            <div className="chart-wrapper">

                                <ResponsiveContainer
                                    width="100%"
                                    height="100%"
                                >

                                    <BarChart
                                        data={chartData}
                                        margin={{
                                            top: 15,
                                            right: 10,
                                            left: -15,
                                            bottom: 5,
                                        }}
                                    >

                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            vertical={false}
                                        />

                                        <XAxis
                                            dataKey="name"
                                            axisLine={false}
                                            tickLine={false}
                                        />

                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                        />

                                        <Tooltip />

                                        <Legend />

                                        <Bar
                                            dataKey="users"
                                            name="Users"
                                            fill="#3867d6"
                                            radius={[5, 5, 0, 0]}
                                        />

                                        <Bar
                                            dataKey="visitors"
                                            name="Visitors"
                                            fill="#20bf6b"
                                            radius={[5, 5, 0, 0]}
                                        />

                                        <Bar
                                            dataKey="services"
                                            name="Services"
                                            fill="#f2994a"
                                            radius={[5, 5, 0, 0]}
                                        />

                                    </BarChart>

                                </ResponsiveContainer>

                            </div>

                        </div>

                    </div>

                </div>


                {/* Pie Chart */}
                <div className="col-xl-4 col-lg-5 mb-4">

                    <div className="dashboard-panel">

                        <div className="panel-header">

                            <div>
                                <h5 className="panel-title">
                                    Overall Distribution
                                </h5>

                                <div className="panel-subtitle">
                                    Current platform overview
                                </div>
                            </div>

                            <FontAwesomeIcon
                                icon={faProjectDiagram}
                            />

                        </div>

                        <div className="panel-body">

                            <div className="small-chart-wrapper">

                                <ResponsiveContainer
                                    width="100%"
                                    height="100%"
                                >

                                    <PieChart>

                                        <Pie
                                            data={pieData}
                                            cx="50%"
                                            cy="45%"
                                            innerRadius={65}
                                            outerRadius={105}
                                            paddingAngle={4}
                                            dataKey="value"
                                        >

                                            <Cell fill="#3867d6" />
                                            <Cell fill="#20bf6b" />
                                            <Cell fill="#f2994a" />
                                            <Cell fill="#eb5757" />

                                        </Pie>

                                        <Tooltip />

                                        <Legend />

                                    </PieChart>

                                </ResponsiveContainer>

                            </div>

                        </div>

                    </div>

                </div>

            </div>


            {/* =====================================================
                Line Chart
            ===================================================== */}
            <div className="row mb-4">

                <div className="col-12">

                    <div className="dashboard-panel">

                        <div className="panel-header">

                            <div>
                                <h5 className="panel-title">
                                    Growth Overview
                                </h5>

                                <div className="panel-subtitle">
                                    User and visitor growth during the
                                    last 8 months
                                </div>
                            </div>

                            <span
                                style={{
                                    fontSize: "12px",
                                    color: "#20bf6b",
                                    fontWeight: "600",
                                }}
                            >
                                <FontAwesomeIcon
                                    icon={faArrowUp}
                                    className="mr-1"
                                />
                                Growing
                            </span>

                        </div>

                        <div className="panel-body">

                            <div
                                style={{
                                    width: "100%",
                                    height: "300px",
                                }}
                            >

                                <ResponsiveContainer
                                    width="100%"
                                    height="100%"
                                >

                                    <LineChart
                                        data={chartData}
                                        margin={{
                                            top: 10,
                                            right: 20,
                                            left: -15,
                                            bottom: 5,
                                        }}
                                    >

                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            vertical={false}
                                        />

                                        <XAxis
                                            dataKey="name"
                                            axisLine={false}
                                            tickLine={false}
                                        />

                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                        />

                                        <Tooltip />

                                        <Legend />

                                        <Line
                                            type="monotone"
                                            dataKey="users"
                                            name="Users"
                                            stroke="#3867d6"
                                            strokeWidth={3}
                                            dot={{
                                                r: 4,
                                            }}
                                            activeDot={{
                                                r: 7,
                                            }}
                                        />

                                        <Line
                                            type="monotone"
                                            dataKey="visitors"
                                            name="Visitors"
                                            stroke="#20bf6b"
                                            strokeWidth={3}
                                            dot={{
                                                r: 4,
                                            }}
                                        />

                                    </LineChart>

                                </ResponsiveContainer>

                            </div>

                        </div>

                    </div>

                </div>

            </div>


            {/* =====================================================
                Bottom Section
            ===================================================== */}
            <div className="row">

                {/* Recent Activities */}
                <div className="col-xl-7 col-lg-7 mb-4">

                    <div className="dashboard-panel">

                        <div className="panel-header">

                            <div>
                                <h5 className="panel-title">
                                    Recent Activity
                                </h5>

                                <div className="panel-subtitle">
                                    Latest updates from your platform
                                </div>
                            </div>

                            <FontAwesomeIcon
                                icon={faClock}
                                style={{
                                    color: "#98a2b3",
                                }}
                            />

                        </div>

                        <div className="panel-body">

                            {activities.map((activity, index) => (

                                <div
                                    className="activity-item"
                                    key={index}
                                >

                                    <div className="activity-icon">

                                        <FontAwesomeIcon
                                            icon={activity.icon}
                                        />

                                    </div>

                                    <div>

                                        <h6 className="activity-title">
                                            {activity.title}
                                        </h6>

                                        <p className="activity-description">
                                            {activity.description}
                                        </p>

                                        <div className="activity-time">
                                            {activity.time}
                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>


                {/* Quick Statistics */}
                <div className="col-xl-5 col-lg-5 mb-4">

                    <div className="dashboard-panel">

                        <div className="panel-header">

                            <div>
                                <h5 className="panel-title">
                                    Quick Statistics
                                </h5>

                                <div className="panel-subtitle">
                                    Overall system performance
                                </div>
                            </div>

                            <FontAwesomeIcon
                                icon={faList}
                                style={{
                                    color: "#98a2b3",
                                }}
                            />

                        </div>

                        <div className="panel-body">

                            {quickStats.map((item, index) => {

                                const value = parseInt(
                                    item.value.replace("%", "")
                                );

                                return (
                                    <div
                                        className="quick-stat"
                                        key={index}
                                    >

                                        <div className="d-flex align-items-center">

                                            <div className="quick-icon">

                                                <FontAwesomeIcon
                                                    icon={item.icon}
                                                />

                                            </div>

                                            <div className="ml-3">

                                                <p className="quick-title">
                                                    {item.title}
                                                </p>

                                                <h6 className="quick-value">
                                                    {item.value}
                                                </h6>

                                            </div>

                                        </div>

                                        <div className="progress">

                                            <div
                                                className="progress-bar"
                                                role="progressbar"
                                                style={{
                                                    width: `${value}%`,
                                                }}
                                            />

                                        </div>

                                    </div>
                                );
                            })}

                        </div>

                    </div>

                </div>

            </div>


            {/* =====================================================
                Mini Information Cards
            ===================================================== */}
            <div className="row mt-1">

                <div className="col-xl-3 col-lg-6 col-md-6 mb-4">

                    <div className="mini-info-card">

                        <div className="mini-icon">
                            <FontAwesomeIcon icon={faUsers} />
                        </div>

                        <div className="mini-title">
                            Registered Users
                        </div>

                        <h3 className="mini-number">
                            {allUser.length}
                        </h3>

                    </div>

                </div>


                <div className="col-xl-3 col-lg-6 col-md-6 mb-4">

                    <div className="mini-info-card">

                        <div className="mini-icon">
                            <FontAwesomeIcon icon={faWrench} />
                        </div>

                        <div className="mini-title">
                            Available Services
                        </div>

                        <h3 className="mini-number">
                            {services.length}
                        </h3>

                    </div>

                </div>


                <div className="col-xl-3 col-lg-6 col-md-6 mb-4">

                    <div className="mini-info-card">

                        <div className="mini-icon">
                            <FontAwesomeIcon
                                icon={faUserGraduate}
                            />
                        </div>

                        <div className="mini-title">
                            Team Members
                        </div>

                        <h3 className="mini-number">
                            {technical_team.length}
                        </h3>

                    </div>

                </div>


                <div className="col-xl-3 col-lg-6 col-md-6 mb-4">

                    <div className="mini-info-card">

                        <div className="mini-icon">
                            <FontAwesomeIcon icon={faBlog} />
                        </div>

                        <div className="mini-title">
                            Published Blogs
                        </div>

                        <h3 className="mini-number">
                            {blog_list.length}
                        </h3>

                    </div>

                </div>

            </div>

        </div>
    );
}


// =========================================================
// Chart Icon
// =========================================================
const faChartIcon = faProjectDiagram;


// =========================================================
// Export
// =========================================================
export default AdminHome;