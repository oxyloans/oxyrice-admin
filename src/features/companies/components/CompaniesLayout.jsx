import React, { useState, useEffect } from "react";
// ✅ correct
import { useNavigate } from "react-router-dom";
import {  SettingOutlined, RobotOutlined, SolutionOutlined, TeamOutlined, DashboardOutlined, BellOutlined } from "@ant-design/icons";

import { Layout, Menu, Row, Grid } from "antd";
import {
  MenuUnfoldOutlined,
  MenuFoldOutlined,
 
  AppstoreOutlined,
} from "@ant-design/icons";

import { Link } from "react-router-dom";
import { MdLogout } from "react-icons/md";

const { Header, Sider, Content, Footer } = Layout;
const { useBreakpoint } = Grid;

const CompaniesLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [openKeys, setOpenKeys] = useState([]);
  const screens = useBreakpoint();
  const [, setIsMobile] = useState(false);
 
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (screens.xs) {
      setCollapsed(true); // Always collapse on small screens
    } else if (screens.md) {
      setCollapsed(false); // Expand on larger screens
    }
  }, [screens]);
const sidebarItems = [
 
  {
    key: "jobs-analytics",
    label: "Jobs Analytics",
    icon: <DashboardOutlined style={{ fontSize: "18px" }} />,
    style: { fontSize: "16px", fontWeight: 500 },
    dropdownItems: [
      {
        key: "jobs-analytics-dashboard",
        label: "Dashboard",
        link: "/admin/exam-flow-dashboard",
      },
    ],
  },
  {
    key: "job-applications",
    label: "Job Applications",
    icon: <TeamOutlined style={{ fontSize: "18px" }} />,
    style: { fontSize: "16px", fontWeight: 500 },
    dropdownItems: [
      {
        key: "job-applicants",
        label: "All Applications",
        link: "/admin/getalljobs",
      },
    ],
  },

  {
    key: "job-management",
    label: "Job Management",
    icon: <AppstoreOutlined style={{ fontSize: "18px" }} />,
    style: { fontSize: "16px", fontWeight: 500 },
    dropdownItems: [
      {
        key: "manage-companies",
        label: "Manage Companies",
        link: "/admin/companylist",
      },
      {
        key: "post-job",
        label: "Add New Job Post",
        link: "/admin/jobsmanage",
      },
      {
        key: "jobs-admin",
        label: "All Jobs Details",
        link: "/admin/jobsadmin",
      },
    ],
  },

  {
    key: "ai-jobs",
    label: "AI Job Management",
    icon: <RobotOutlined style={{ fontSize: "18px" }} />,
    style: { fontSize: "16px", fontWeight: 500 },
    dropdownItems: [
      {
        key: "ai-jobs",
        label: "AI Jobs",
        link: "/admin/ai-jobs",
      },
    ],
  },

  {
    key: "careers",
    label: "Careers",
    icon: <SolutionOutlined style={{ fontSize: "18px" }} />,
    style: { fontSize: "16px", fontWeight: 500 },
    dropdownItems: [
      {
        key: "we-are-hiring",
        label: "We're Hiring",
        link: "/admin/wearehiring",
      },
    ],
  },

  {
    key: "system-settings",
    label: "System Configuration",
    icon: <SettingOutlined style={{ fontSize: "18px" }} />,
    style: { fontSize: "16px", fontWeight: 500 },
    dropdownItems: [
      {
        key: "system-configuration",
        label: "Configuration",
        link: "/admin/system-configuration",
      },
      {
        key: "daily-notifications",
        label: "Daily Notifications",
        link: "/admin/daily-notifications",
      },
    ],
  },
  // {
  //   key: "ibj-ibbs-fd-sales",
  //   label: "IBJ / IBBS / FD Sales",
  //   icon: <BarChartOutlined style={{ fontSize: "18px" }} />,
  //   style: { fontSize: "16px", fontWeight: 500 },
  //   dropdownItems: [
  //     {
  //       key: "manage-ibj-official",
  //       label: "IBJ Official",
  //       link: "/admin/ibj-official",
  //     },
  //     {
  //       key: "manage-iibs-summit",
  //       label: "IIBS Summit",
  //       link: "/admin/iibs-summit",
  //     },
  //     {
  //       key: "manage-fd-sales-images",
  //       label: "FD Sales Images",
  //       link: "/admin/fd-sales-images",
  //     },
  //   ],
  // },

  // {
  //   key: "content-management",
  //   label: "Content Management",
  //   icon: <FileTextOutlined style={{ fontSize: "18px" }} />,
  //   style: { fontSize: "16px", fontWeight: 500 },
  //   dropdownItems: [
  //     {
  //       key: "news-papers",
  //       label: "News Papers",
  //       link: "/admin/news-papers",
  //     },
  //     {
  //       key: "digital-investment",
  //       label: "Digital Investment",
  //       link: "/admin/digitalinvestment",
  //     },
  //     {
  //       key: "rotary-data",
  //       label: "Rotary Data",
  //       link: "/admin/rotarydata",
  //     },
  //     {
  //       key: "student-sales-data",
  //       label: "Student Sales Data",
  //       link: "/admin/studentsalesdata",
  //     },
  //   ],
  // },

  // {
  //   key: "blog-management",
  //   label: "Manage Blogs",
  //   icon: <ReadOutlined style={{ fontSize: "18px" }} />,
  //   style: { fontSize: "16px", fontWeight: 500 },
  //   dropdownItems: [
  //     {
  //       key: "campaign-comments",
  //       label: "Comments & Likes",
  //       link: "/admin/campaignwithcomments",
  //     },
  //   ],
  // },

  // {
  //   key: "business-cards",
  //   label: "Business Cards",
  //   icon: <IdcardOutlined style={{ fontSize: "18px" }} />,
  //   style: { fontSize: "16px", fontWeight: 500 },
  //   dropdownItems: [
  //     {
  //       key: "manage-business-cards",
  //       label: "Business Cards",
  //       link: "/admin/business-cards",
  //     },
  //   ],
  // },
  // {
  //   key: "summit",
  //   label: "Summit",
  //   icon: <BankOutlined style={{ fontSize: "18px" }} />,
  //   style: { fontSize: "16px", fontWeight: 500 },
  //   dropdownItems: [
  //     {
  //       key: "hysea-summit",
  //       label: "Summit",
  //       link: "/admin/hysea-summit",
  //     },
  //   ],
  // },
];


  const toggleCollapse = () => {
    setCollapsed((prev) => !prev);
  };
  const handleOpenChange = (keys) =>
    setOpenKeys(keys.length ? [keys.pop()] : []);

  const handleSignOut = () => {
    const currentPath = window.location.pathname + window.location.search;
    localStorage.clear(); // Clear all local storage items
    sessionStorage.clear(); // Clear all session storage items
    localStorage.setItem("redirectAfterLogin_companies", currentPath);
    window.location.href = "/admin/companieslogin"; // Redirect to login
  };

  const date = new Date();
  const fullYear = date.getFullYear();

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        collapsed={collapsed}
        onCollapse={setCollapsed}
        breakpoint="md"
        width={screens.xs ? 240 : 240}
        collapsedWidth={screens.xs ? 0 : 80}
        style={{
          backgroundColor: "#1A202C", // Sidebar background color
          zIndex: 1000,
          // left: collapsed ? (isMobile ? "-200px" : "-80px") : 0,
          left: 0,
          top: 0,
          transition: "left 0.3s ease-in-out", // Smoother transition
          position: "fixed",
          height: "100vh",
          overflowY: "auto",
        }}
      >
        <div className="demo-logo-vertical" style={{ padding: "10px 0" }}>
          <Row justify="center" align="middle">
            <div
              className=" text-center font-bold my-0"
              style={{ fontSize: 24 }}
            >
              <Link
                to="/admin/companylist"
                style={{
                  fontSize: "20px",
                  color: "#fff",
                  textAlign: "center",
                  textDecoration: "none", // Add this if you want to remove underline
                }}
              >
                <span style={{ color: "#08EC32AB" }}>
                  {collapsed ? "A" : "ASKOXY"}
                </span>
                <span style={{ color: "#FFBA02" }}>
                  {collapsed ? "" : ".AI"}
                </span>
              </Link>
            </div>
          </Row>
        </div>
        <div
          style={{ textAlign: "center", marginTop: "0px" }}
          className="bg-gray-800 text-white my-5 h-6"
        >
          <Link to="/admin/companylist" style={{ textDecoration: "none" }}>
            <strong className="my-6 " style={{ fontSize: "14px" }}>
              {collapsed ? "J" : "Job Portal Admin"}
            </strong>
          </Link>
        </div>
        <Menu
          theme="" // or "" if you prefer default dark mode styles
          mode="inline"
          openKeys={openKeys}
          onOpenChange={handleOpenChange}
          style={{
            color: "#A7B1C2",
          }}
        >
          {sidebarItems.map((item) =>
            item.dropdownItems ? (
              <Menu.SubMenu
                key={item.key}
                icon={item.icon}
                title={
                  <span className={` ${collapsed ? "hidden" : "inline"}`}>
                    {item.label}
                  </span>
                }
                className="text-white hover:bg-black hover:text-black"
              >
                {item.dropdownItems.map((dropdownItem) => (
                  <Menu.Item
                    key={dropdownItem.key}
                    className="bg-gray-800 text-white hover:bg-black hover:text-white" // Unified background and hover behavior
                  >
                    <Link
                      to={dropdownItem.link}
                      className="flex items-center text-white hover:text-black no-underline"
                    >
                      {/* Ensure icon is rendered correctly */}
                      <span className="mr-1 text-white hover:text-black">
                        {dropdownItem.icon}{" "}
                        {/* icon should be a valid JSX element */}
                      </span>
                      <span className="hover:text-black">
                        {dropdownItem.label}
                      </span>
                    </Link>
                  </Menu.Item>
                ))}
              </Menu.SubMenu>
            ) : (
              <Menu.Item
                key={item.key}
                className="text-white" // Remove background on hover
              >
                <Link
                  to={item.link}
                  className="flex items-center text-white hover:text-black no-underline"
                >
                  <span className=" hover:text-black">{item.icon}</span>
                  <span
                    className={`ml-2 ${collapsed ? "hidden" : "inline"} hover:text-black`}
                  >
                    {item.label}
                  </span>
                </Link>
              </Menu.Item>
            )
          )}
        </Menu>
      </Sider>

      <Layout>
        <Header
          style={{
            padding: screens.xs ? "0 12px" : "0 18px",
            background: "#fff",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 1px 4px rgba(0, 0, 0, 0.1)",
            width: screens.xs
              ? "100%"
              : `calc(100% - ${collapsed ? "80px" : "240px"})`,
            marginLeft: screens.xs ? "0px" : collapsed ? "80px" : "240px",
            position: "fixed",
            top: 0,
            zIndex: 9,
            height: 64, // Ensure it's positioned correctly
          }}
        >
          <button
            onClick={toggleCollapse}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "18px",
              color: "#1AB394",
            }}
          >
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </button>

          <div
            onClick={handleSignOut}
            style={{ display: "flex", alignItems: "center", cursor: "pointer" }}
          >
            <MdLogout
              style={{ marginRight: "8px", color: "#999C9E", fontSize: "14px" }}
            />
            <span style={{ color: "#999C9E", fontSize: "14px" }}>Log out</span>
          </div>
        </Header>
        <Content
          style={{
            margin: screens.xs
              ? "80px 16px 16px"
              : `80px 16px 16px ${collapsed ? "80px" : "240px"}`,
            padding: screens.xs ? 12 : 24,
            background: "#fff",
            width: screens.xs
              ? "100%"
              : `calc(100% - ${collapsed ? "80px" : "240px"})`,
            marginLeft: screens.xs ? "0px" : collapsed ? "80px" : "240px",
            position: "relative", // Ensure it's positioned correctly
          }}
        >
          {children}
        </Content>
        <Footer
          style={{
            textAlign: "center",
            background: "#fff",
            width: screens.xs
              ? "100%"
              : `calc(100% - ${collapsed ? "80px" : "240px"})`,
            marginLeft: screens.xs ? "0px" : collapsed ? "80px" : "240px",
            position: "relative", // Ensure it's positioned correctly
            bottom: 0,
          }}
        >
          ASKOXY.AI Admin ©{fullYear} Created by ASKOXY.AI Company
        </Footer>
      </Layout>
      {/* Custom scrollbar styling */}
      <style>{`
        /* Customize scrollbar for the menu */
        .ant-menu::-webkit-scrollbar {
          width: 5px;
        }

        .ant-menu::-webkit-scrollbar-track {
          background: #1a202c;
        }

        .ant-menu::-webkit-scrollbar-thumb {
          background-color: #4a5568;
          border-radius: 10px;
        }

        /* For Firefox */
        .ant-menu {
          scrollbar-width: thin;
          scrollbar-color: #4a5568 #1a202c;
        }

        /* Custom scrollbar for the entire Sider */
        .ant-layout-sider::-webkit-scrollbar {
          width: 5px;
        }

        .ant-layout-sider::-webkit-scrollbar-track {
          background: #1a202c;
        }

        .ant-layout-sider::-webkit-scrollbar-thumb {
          background-color: #4a5568;
          border-radius: 10px;
        }

        /* For Firefox */
        .ant-layout-sider {
          scrollbar-width: thin;
          scrollbar-color: #4a5568 #1a202c;
        }

        /* Menu hover + active colors to keep text visible */
        .ant-menu-dark,
        .ant-menu-dark .ant-menu-sub,
        .ant-layout-sider .ant-menu {
          background: #1a202c;
          color: #e2e8f0;
        }

        .ant-layout-sider .ant-menu-item,
        .ant-layout-sider .ant-menu-submenu-title {
          color: #e2e8f0;
        }

        .ant-layout-sider .ant-menu-item a,
        .ant-layout-sider .ant-menu-submenu-title span {
          color: #e2e8f0;
        }

        .ant-layout-sider .ant-menu-item:hover,
        .ant-layout-sider .ant-menu-item-active,
        .ant-layout-sider .ant-menu-submenu-title:hover,
        .ant-layout-sider .ant-menu-submenu-open,
        .ant-layout-sider .ant-menu-item-selected {
          background-color: #2d3748 !important;
          color: #ffffff !important;
        }

        .ant-layout-sider .ant-menu-item:hover a,
        .ant-layout-sider .ant-menu-item-active a,
        .ant-layout-sider .ant-menu-item-selected a,
        .ant-layout-sider .ant-menu-submenu-title:hover span {
          color: #ffffff !important;
        }
      `}</style>
    </Layout>
  );
};

export default CompaniesLayout;
