import React, { useState, useEffect } from "react";
import {
  Table,
  Button,
  Tag,
  Avatar,
  Modal,
  message,
  Switch,
  Typography,
  Spin,
  Form,
  Input,
  Select,
  DatePicker,
  InputNumber,
  Row,
  Col,
  Divider,
} from "antd";
import {
  EditOutlined,
  ExclamationCircleOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import axiosInstance from "../../../core/config/axiosInstance";
import BASE_URL from "../../../core/config/Config";
import CompaniesLayout from "../components/CompaniesLayout";
import "antd/dist/reset.css";

const { Title, Text } = Typography;
const { confirm } = Modal;
const { Option } = Select;
const { TextArea } = Input;

const JobsAdminPage = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updateLoading, setUpdateLoading] = useState(null);
  const [isUpdateModalVisible, setIsUpdateModalVisible] = useState(false);
  const [currentJob, setCurrentJob] = useState(null);
  const [form] = Form.useForm();
  const [isActive, setIsActive] = useState(true);
  const [countryCode, setCountryCode] = useState("+91");
  const [contactNumber, setContactNumber] = useState("");
  const [pagination, setPagination] = useState({ current: 1, pageSize: 20 });

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(
        `${BASE_URL}/marketing-service/campgin/getalljobsbyuserid`,
      );
      const data = Array.isArray(response.data)
        ? response.data
        : Array.isArray(response.data?.data)
          ? response.data.data
          : [];
      setJobs(data);
    } catch (error) {
      console.error("Error fetching jobs:", error);
      message.error("Failed to load jobs. Please try again.");
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusToggle = async (jobId, currentStatus) => {
    confirm({
      title: "Confirm Status Change",
      icon: <ExclamationCircleOutlined />,
      content: `Are you sure you want to ${
        currentStatus ? "deactivate" : "activate"
      } this job?`,
      okText: "Yes",
      cancelText: "No",
      onOk: async () => {
        try {
          setUpdateLoading(jobId);
          await axiosInstance.post(
            `${BASE_URL}/marketing-service/campgin/updatejobstatus`,
            {
              id: jobId,
              jobStatus: currentStatus !== undefined ? !currentStatus : true,
            },
          );

          setJobs((prevJobs) =>
            prevJobs.map((job) =>
              job.id === jobId
                ? {
                    ...job,
                    jobStatus:
                      currentStatus !== undefined ? !currentStatus : true,
                  }
                : job,
            ),
          );

          message.success(
            `Job ${
              currentStatus !== undefined && currentStatus
                ? "deactivated"
                : "activated"
            } successfully`,
          );
        } catch (error) {
          console.error("Error updating job status:", error);
          message.error("Failed to update job status. Please try again.");
        } finally {
          setUpdateLoading(null);
        }
      },
    });
  };

  const handleUpdate = (job) => {
    setCurrentJob(job);

    // Parse qualifications safely
    let qualification = "";
    let qualificationPercentage = 0;

    if (job.qualifications && typeof job.qualifications === "string") {
      const qualMatch = job.qualifications.match(/^(.*?)\s+above\s+(\d+)%$/);
      if (qualMatch) {
        qualification = qualMatch[1] || "";
        qualificationPercentage = parseInt(qualMatch[2], 10) || 0;
      } else {
        qualification = job.qualifications;
      }
    }

    // Parse contact number safely
    setCountryCode(job.countryCode || "+91");
    setContactNumber(job.contactNumber || "");

    // Set form values with null checks
    form.setFieldsValue({
      jobTitle: job.jobTitle || "",
      jobDesignation: job.jobDesignation || "",
      companyName: job.companyName || "",
      industry: job.industry || "",
      jobLocations: job.jobLocations
        ? job.jobLocations
            .split(",")
            .map((loc) => loc.trim())
            .filter(Boolean)
        : [],
      jobType: job.jobType || "",
      workMode: job.workMode || "",
      description: job.description || "",
      benefits: job.benefits || "",
      skills: job.skills
        ? job.skills
            .split(",")
            .map((skill) => skill.trim())
            .filter(Boolean)
        : [],
      salaryMin: job.salaryMin ?? undefined,
      salaryMax: job.salaryMax ?? undefined,
      qualification: qualification || "",
      qualificationPercentage: qualificationPercentage || undefined,
      applicationDeadLine: job.applicationDeadLine
        ? dayjs(job.applicationDeadLine)
        : undefined,
      experience: job.experience || "",
      companyLogo: job.companyLogo || "",
      companyEmail: job.companyEmail || "",
      jobSource: job.jobSource || "",
    });

    setIsActive(job.jobStatus ?? true);
    setIsUpdateModalVisible(true);
  };

  const handleUpdateSubmit = async (formValues) => {
    if (!currentJob) return;

    const userId =
      localStorage.getItem("admin_uniquId") ||
      localStorage.getItem("userId") ||
      "";

    try {
      setUpdateLoading(currentJob.id);

      const payload = {
        id: currentJob.id,
        applicationDeadLine:
          formValues.applicationDeadLine?.toISOString() ?? undefined,
        jobTitle: formValues.jobTitle || "",
        jobDesignation: formValues.jobDesignation || "",
        companyName: formValues.companyName || "",
        industry: formValues.industry || "",
        userId: userId,
        jobLocations: formValues.jobLocations?.filter(Boolean).join(",") || "",
        jobType: formValues.jobType || "",
        workMode: formValues.workMode || "",
        description: formValues.description || "",
        benefits: formValues.benefits || "",
        jobStatus: isActive ?? true,
        skills: formValues.skills?.filter(Boolean).join(",") || "",
        salaryMin: formValues.salaryMin ?? undefined,
        salaryMax: formValues.salaryMax ?? undefined,
        qualifications: formValues.qualificationPercentage
          ? `${formValues.qualification || ""} above ${
              formValues.qualificationPercentage
            }%`
          : formValues.qualification || "",
        experience: Array.isArray(formValues.experience)
          ? formValues.experience.filter(Boolean).join(", ")
          : formValues.experience || "",
        contactNumber: contactNumber || "",
        countryCode: countryCode || "+91",
        companyLogo: formValues.companyLogo || "",
        companyEmail: formValues.companyEmail || "",
        jobSource: formValues.jobSource || "",
      };

      await axiosInstance.post(
        `${BASE_URL}/marketing-service/campgin/postajob`,
        payload,
      );

      form.resetFields();
      setIsUpdateModalVisible(false);
      setCurrentJob(null);
      message.success("Job updated successfully!");
      fetchJobs();
    } catch (error) {
      message.error("Failed to update job. Please try again.");
      console.error("Error updating job:", error);
    } finally {
      setUpdateLoading(null);
    }
  };

  const handleModalCancel = () => {
    setIsUpdateModalVisible(false);
    setCurrentJob(null);
    form.resetFields();
  };

  const formatSalary = (min, max) => {
    if (min == null || max == null) {
      return "Salary not disclosed";
    }
    return `₹${min.toLocaleString()} - ₹${max.toLocaleString()}`;
  };

  const formatDate = (timestamp) => {
    if (!timestamp) {
      return "N/A";
    }
    return new Date(timestamp).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const columns = [
    {
      title: "S.NO",
      key: "serial",
      align: "center",

      render: (_, __, index) =>
        (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    {
      title: "Company",
      dataIndex: "companyLogo",
      key: "company",
      width: 180,
      render: (logo, record) => (
        <div className="flex items-center space-x-2">
          <div className="hidden md:block">
            <div className="font-medium text-sm">
              {record.companyName || "N/A"}
            </div>
            <div className="text-sm text-gray-500">
              {record.industry || "N/A"}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Position",
      key: "position",
      width: 220,
      render: (_, record) => (
        <div>
          <div className="font-medium text-sm mb-1">{record.jobTitle}</div>
          <div className="text-sm text-gray-600 mb-1">
            {record.jobDesignation}
          </div>
          <div className="flex flex-wrap gap-1">
            <Tag color="blue">{record.jobType || "N/A"}</Tag>
            <Tag color="green">{record.workMode || "N/A"}</Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Details",
      key: "details",
      width: 240,
      render: (_, record) => (
        <div className="text-sm space-y-1 break-words whitespace-normal">
          <div>
            <strong>Location:</strong> {record.jobLocations || "N/A"}
          </div>
          <div>
            <strong>Salary:</strong>{" "}
            {formatSalary(record.salaryMin, record.salaryMax)}
          </div>
          <div>
            <strong>Experience:</strong> {record.experience || "N/A"}
          </div>
        </div>
      ),
    },
    {
      title: "Skills",
      dataIndex: "skills",
      key: "skills",
      width: 220,
      render: (skills) => (
        <div
          className="text-sm max-w-[200px] max-h-[100px] overflow-y-auto text-gray-700 p-2  [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          title={skills || ""}
        >
          {skills}
        </div>
      ),
    },
    {
      title: "Company Details",
      key: "job_details",
      width: 240,
      render: (record) => (
        <div className="text-sm flex flex-col space-y-1 text-gray-700">
          {record.applicationDeadLine && (
            <div>
              <span className="font-semibold text-gray-900">Deadline: </span>
              {formatDate(record.applicationDeadLine)}
            </div>
          )}
          {record.companyEmail && (
            <div>
              <span className="font-semibold text-gray-900">Email: </span>
              {record.companyEmail}
            </div>
          )}
          {record.jobSource && (
            <div>
              <span className="font-semibold text-gray-900">Source: </span>
              {record.jobSource}
            </div>
          )}
          {(record.countryCode || record.contactNumber) && (
            <div>
              <span className="font-semibold text-gray-900">Contact: </span>
              {record.countryCode || ""} {record.contactNumber || "N/A"}
            </div>
          )}
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",

      render: (_, record) => (
        <div className="flex flex-col gap-2">
          <Button
            type="primary"
            size="middle"
            style={{
              backgroundColor: "#008cba",
              borderColor: "#008cba",
              color: "#ffffff",
              borderRadius: "8px",
            }}
            className="text-white shadow-sm hover:opacity-90 transition-opacity"
            icon={<EditOutlined />}
            onClick={() => handleUpdate(record)}
            loading={updateLoading === record.id}
          >
            Update
          </Button>
          <Button
            size="middle"
            style={{
              backgroundColor: record.jobStatus ? "#1ab394" : "#6c757d",
              borderColor: record.jobStatus ? "#1ab394" : "#6c757d",
              color: "#ffffff",
              borderRadius: "8px",
            }}
            className="text-white shadow-sm hover:opacity-90 transition-opacity"
            loading={updateLoading === record.id}
            onClick={() => handleStatusToggle(record.id, record.jobStatus)}
          >
            {record.jobStatus ? "Active" : "Inactive"}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <CompaniesLayout>
      <div className="p-4 sm:p-6 md:p-8 min-h-screen">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 max-w-7xl mx-auto gap-4">
          <div>
            <Title level={3} className="!m-0 text-gray-800 font-bold">
              Jobs Management
            </Title>
            <Text type="secondary" className="text-sm">
              View, manage, activate/deactivate, and update job postings
            </Text>
          </div>
          <Button
            type="primary"
            size="middle"
            icon={<PlusOutlined />}
            onClick={() => navigate("/admin/jobsmanage")}
            style={{
              backgroundColor: "#008cba",
              borderColor: "#008cba",
              color: "#ffffff",
              borderRadius: "8px",
            }}
            className="shadow-sm hover:opacity-90 transition-opacity"
          >
            Add New Job Post
          </Button>
        </div>

        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <Spin size="large" />
            </div>
          ) : (
            <Table
              columns={columns}
              dataSource={jobs}
              rowKey="id"
              scroll={{ x: true }}
              pagination={{
                current: pagination.current,
                pageSize: pagination.pageSize,

                showTotal: (total, range) =>
                  `${range[0]}-${range[1]} of ${total} jobs`,
              }}
              onChange={(pag) =>
                setPagination({
                  current: pag.current || 1,
                  pageSize: pag.pageSize || 20,
                })
              }
              className="shadow-sm rounded-lg overflow-hidden border border-gray-200"
            />
          )}
        </div>

        {/* Update Job Modal */}
        <Modal
          title={
            <div style={{ fontSize: 16, fontWeight: 600, color: "#1f2937" }}>
              Edit Job Post{" "}
              {currentJob?.jobTitle ? `- ${currentJob.jobTitle}` : ""}
            </div>
          }
          open={isUpdateModalVisible}
          onCancel={handleModalCancel}
          onOk={() => form.submit()}
          confirmLoading={updateLoading === currentJob?.id}
          okText="Update Job"
          cancelText="Cancel"
          okButtonProps={{
            style: {
              backgroundColor: "#1ab394",
              borderColor: "#1ab394",
              color: "#ffffff",
              borderRadius: "8px",
            },
          }}
          cancelButtonProps={{
            style: {
              borderColor: "#d9d9d9",
              color: "#555",
              borderRadius: "8px",
            },
          }}
          destroyOnClose
          width={820}
          bodyStyle={{
            maxHeight: "calc(80vh - 120px)",
            overflowY: "auto",
            overflowX: "hidden",
            padding: "16px 24px",
          }}
          styles={{
            body: {
              maxHeight: "calc(80vh - 120px)",
              overflowY: "auto",
              overflowX: "hidden",
              padding: "16px 24px",
            },
          }}
        >
          <Form form={form} layout="vertical" onFinish={handleUpdateSubmit}>
            {/* Basic Information */}
            <Divider
              orientation="left"
              orientationMargin="0"
              style={{
                margin: "8px 0 16px",
                color: "#008cba",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              Basic Information
            </Divider>

            <Row gutter={16}>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Job Title"
                  name="jobTitle"
                  rules={[
                    { required: true, message: "Please enter job title" },
                  ]}
                >
                  <Input placeholder="Enter job title" />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Job Designation"
                  name="jobDesignation"
                  rules={[
                    { required: true, message: "Please enter job designation" },
                  ]}
                >
                  <Input placeholder="Enter job designation" />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Job Type"
                  name="jobType"
                  rules={[
                    { required: true, message: "Please select job type" },
                  ]}
                >
                  <Select placeholder="Select job type">
                    <Option value="Full-time">Full-time</Option>
                    <Option value="Part-time">Part-time</Option>
                    <Option value="Contract">Contract</Option>
                    <Option value="Internship">Internship</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Work Mode"
                  name="workMode"
                  rules={[
                    { required: true, message: "Please select work mode" },
                  ]}
                >
                  <Select placeholder="Select work mode">
                    <Option value="Remote">Remote</Option>
                    <Option value="On-site">On-site</Option>
                    <Option value="Hybrid">Hybrid</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              label="Job Locations"
              name="jobLocations"
              rules={[
                { required: true, message: "Please enter job locations" },
              ]}
            >
              <Select
                mode="tags"
                placeholder="Enter job locations (press Enter to add)"
                style={{ width: "100%" }}
              />
            </Form.Item>

            <Form.Item
              label="Skills Required"
              name="skills"
              rules={[
                { required: true, message: "Please enter required skills" },
              ]}
            >
              <Select
                mode="tags"
                placeholder="Enter required skills (press Enter to add)"
                style={{ width: "100%" }}
              />
            </Form.Item>

            {/* Company Information */}
            <Divider
              orientation="left"
              orientationMargin="0"
              style={{
                margin: "18px 0 16px",
                color: "#008cba",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              Company Information
            </Divider>

            <Row gutter={16}>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Company Name"
                  name="companyName"
                  rules={[
                    { required: true, message: "Please enter company name" },
                  ]}
                >
                  <Input placeholder="Enter company name" />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Industry"
                  name="industry"
                  rules={[{ required: true, message: "Please enter industry" }]}
                >
                  <Input placeholder="Enter industry" />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col xs={24} sm={12}>
                <Form.Item label="Company Logo URL" name="companyLogo">
                  <Input placeholder="Enter company logo URL" />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Company Email"
                  name="companyEmail"
                  rules={[
                    { type: "email", message: "Please enter valid email" },
                  ]}
                >
                  <Input placeholder="Enter company email" />
                </Form.Item>
              </Col>
            </Row>

            {/* Compensation & Requirements */}
            <Divider
              orientation="left"
              orientationMargin="0"
              style={{
                margin: "18px 0 16px",
                color: "#008cba",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              Compensation & Requirements
            </Divider>

            <Row gutter={16}>
              <Col xs={24} sm={12}>
                <Form.Item label="Minimum Salary (₹)" name="salaryMin">
                  <InputNumber
                    placeholder="Enter minimum salary"
                    style={{ width: "100%" }}
                    formatter={(value) =>
                      `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                    }
                    parser={(value) => value.replace(/₹\s?|(,*)/g, "")}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item label="Maximum Salary (₹)" name="salaryMax">
                  <InputNumber
                    placeholder="Enter maximum salary"
                    style={{ width: "100%" }}
                    formatter={(value) =>
                      `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                    }
                    parser={(value) => value.replace(/₹\s?|(,*)/g, "")}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Qualification"
                  name="qualification"
                  rules={[
                    { required: true, message: "Please enter qualification" },
                  ]}
                >
                  <Input placeholder="e.g. B.Tech / Degree" />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Qualification Percentage (%)"
                  name="qualificationPercentage"
                >
                  <InputNumber
                    placeholder="Enter percentage"
                    style={{ width: "100%" }}
                    min={0}
                    max={100}
                    formatter={(value) => `${value}%`}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Experience Required"
                  name="experience"
                  rules={[
                    {
                      required: true,
                      message: "Please enter experience required",
                    },
                  ]}
                >
                  <Input placeholder="e.g. 2-4 years" />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  label="Application Deadline"
                  name="applicationDeadLine"
                >
                  <DatePicker
                    style={{ width: "100%" }}
                    placeholder="Select deadline"
                    format="YYYY-MM-DD"
                  />
                </Form.Item>
              </Col>
            </Row>

            {/* Job Details */}
            <Divider
              orientation="left"
              orientationMargin="0"
              style={{
                margin: "18px 0 16px",
                color: "#008cba",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              Job Details
            </Divider>

            <Form.Item
              label="Job Description"
              name="description"
              rules={[
                { required: true, message: "Please enter job description" },
              ]}
            >
              <TextArea rows={4} placeholder="Enter job description" />
            </Form.Item>

            <Form.Item label="Benefits" name="benefits">
              <TextArea rows={3} placeholder="Enter benefits" />
            </Form.Item>

            <Form.Item label="Job Source" name="jobSource">
              <Input placeholder="Enter job source (e.g. LinkedIn, Referral)" />
            </Form.Item>

            {/* Contact Information */}
            <Divider
              orientation="left"
              orientationMargin="0"
              style={{
                margin: "18px 0 16px",
                color: "#008cba",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              Contact Information
            </Divider>

            <Row gutter={16}>
              <Col xs={24} sm={8}>
                <Form.Item label="Country Code">
                  <Select
                    value={countryCode}
                    onChange={setCountryCode}
                    style={{ width: "100%" }}
                  >
                    <Option value="+91">+91 (IN)</Option>
                    <Option value="+1">+1 (US)</Option>
                    <Option value="+44">+44 (UK)</Option>
                    <Option value="+971">+971 (AE)</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} sm={16}>
                <Form.Item label="Contact Number">
                  <Input
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    placeholder="Enter contact number"
                  />
                </Form.Item>
              </Col>
            </Row>

            {/* Job Status */}
            <Divider
              orientation="left"
              orientationMargin="0"
              style={{
                margin: "18px 0 16px",
                color: "#008cba",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              Job Status
            </Divider>

            <Form.Item label="Status">
              <div className="flex items-center gap-3">
                <Switch
                  checked={isActive}
                  onChange={setIsActive}
                  checkedChildren="Active"
                  unCheckedChildren="Inactive"
                  style={{
                    backgroundColor: isActive ? "#1ab394" : "#6c757d",
                  }}
                />
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: isActive ? "#1ab394" : "#6c757d",
                  }}
                >
                  {isActive ? "Active" : "Inactive"}
                </span>
              </div>
            </Form.Item>
          </Form>
        </Modal>
      </div>
    </CompaniesLayout>
  );
};

export default JobsAdminPage;
