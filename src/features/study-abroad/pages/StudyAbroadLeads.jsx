import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Alert,
  Avatar,
  Button,
  Input,
  Space,
  Table,
  Tag,
  Typography,
} from "antd";
import { ReloadOutlined, SearchOutlined } from "@ant-design/icons";
import StudyAbroadAdminLayout from "../components/StudyAbroadAdminLayout";
import { fetchStudyAbroadLeads } from "../api/studyAbroadLeadsApi";

const { Paragraph, Text, Title } = Typography;

const formatPhone = (countryCode, number) => {
  if (!number) return "Not provided";
  return countryCode ? `${countryCode} ${number}` : number;
};

const formatDateTime = (value) => {
  if (!value) return "Not provided";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleString("en-IN", {
    dateStyle: "medium",
    // timeStyle: "short",
  });
};

const StudyAbroadLeads = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchText, setSearchText] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const loadLeads = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchStudyAbroadLeads();
      setLeads(Array.isArray(data) ? data : []);
    } catch (requestError) {
      setLeads([]);
      setError(
        requestError?.response?.data?.message ||
          requestError?.message ||
          "Unable to load study abroad leads.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  const filteredLeads = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    if (!query) return leads;

    return leads.filter((lead) => {
      const universityNames = (lead.selectedUniversities || [])
        .map((uni) => `${uni?.name || ""} ${uni?.campusCity || ""}`)
        .join(" ");

      return [
        lead.leadId,
        lead.fullName,
        lead.email,
        lead.mobileNumber,
        lead.whatsappNumber,
        lead.currentCountry,
        lead.preferredStudyCountry,
        lead.courseCategory,
        lead.preferredCourse,
        lead.studyLevel,
        lead.intakeMonth,
        lead.intakeYear,
        lead.highestQualification,
        lead.graduationYear,
        lead.percentageOrCgpa,
        lead.leadSource,
        lead.additionalComments,
        universityNames,
      ].some((field) => String(field || "").toLowerCase().includes(query));
    });
  }, [leads, searchText]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchText]);

  const columns = [
    {
      title: "S.No.",
      key: "serialNumber",
     
      align: "center",
      render: (_, __, index) => (currentPage - 1) * pageSize + index + 1,
    },
    {
      title: "Lead",
      key: "lead",
      render: (_, record) => (
        <Space direction="vertical" size={2}>
          <Text strong>{record.fullName || "Not provided"}</Text>
          <Tag color="geekblue">{record.leadId || "N/A"}</Tag>
          {record.leadSource && <Tag color="default">{record.leadSource}</Tag>}
        </Space>
      ),
    },
    {
      title: "Contact",
      key: "contact",
      render: (_, record) => (
        <Space direction="vertical" size={0}>
          <Text>{record.email || "Not provided"}</Text>
          <Text type="secondary">
            Mobile: {formatPhone(record.countryCode, record.mobileNumber)}
          </Text>
          <Text type="secondary">
            WhatsApp: {formatPhone(record.countryCode, record.whatsappNumber)}
          </Text>
          <Text type="secondary">
            Country: {record.currentCountry || "Not provided"}
          </Text>
        </Space>
      ),
    },
    {
      title: "Study Preference",
      key: "studyPreference",
      render: (_, record) => (
        <Space direction="vertical" size={2}>
          <Tag color="blue">
            {record.preferredStudyCountry || "Not provided"}
          </Tag>
          <Text>
            {record.studyLevel || "Not provided"}
            {record.preferredCourse ? ` · ${record.preferredCourse}` : ""}
          </Text>
          <Text type="secondary">
            Category: {record.courseCategory || "Not provided"}
          </Text>
          <Text type="secondary">
            Intake:{" "}
            {record.intakeMonth || record.intakeYear
              ? `${record.intakeMonth || ""} ${record.intakeYear || ""}`.trim()
              : "Not provided"}
          </Text>
        </Space>
      ),
    },
    {
      title: "Selected Universities",
      dataIndex: "selectedUniversities",
      key: "selectedUniversities",
      render: (universities) => {
        if (!Array.isArray(universities) || universities.length === 0) {
          return <Text type="secondary">Not provided</Text>;
        }
        return (
          <Space direction="vertical" size={6}>
            {universities.map((uni) => (
              <Space key={uni.id || uni.name} size={8} align="center">
                {uni.logo && (
                  <Avatar
                    src={uni.logo}
                    size={24}
                    shape="square"
                    alt={uni.name}
                  />
                )}
                <div>
                  {uni.website ? (
                    <a
                      href={uni.website}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {uni.name}
                    </a>
                  ) : (
                    <Text strong>{uni.name}</Text>
                  )}
                  {uni.campusCity && (
                    <div>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {uni.campusCity}
                      </Text>
                    </div>
                  )}
                </div>
              </Space>
            ))}
          </Space>
        );
      },
    },
    {
      title: "Academics",
      key: "academics",
      render: (_, record) => (
        <Space direction="vertical" size={0}>
          <Text>{record.highestQualification || "Not provided"}</Text>
          <Text type="secondary">
            Grad Year: {record.graduationYear || "Not provided"}
          </Text>
          <Text type="secondary">
            Score: {record.percentageOrCgpa || "Not provided"}
          </Text>
          {record.workExperience && (
            <Text type="secondary">Exp: {record.workExperience}</Text>
          )}
        </Space>
      ),
    },
    {
      title: "Comments",
      dataIndex: "additionalComments",
      key: "additionalComments",
      render: (value) => (
        <Paragraph ellipsis={{ rows: 2, expandable: true }} className="!mb-0">
          {value || "No comments"}
        </Paragraph>
      ),
    },
    {
      title: "Submitted At",
      dataIndex: "submittedAt",
      key: "submittedAt",
      render: (value) => <Text>{formatDateTime(value)}</Text>,
    },
  ];

  return (
    <StudyAbroadAdminLayout>
      <Space
        align="start"
        size={16}
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 20,
          flexWrap: "wrap",
        }}
      >
        <div>
          <Title level={3} style={{ margin: 0 }}>
            Study Abroad Leads
          </Title>
          <Text type="secondary">
            View and search all submitted study-abroad leads and university
            preferences.
          </Text>
        </div>
        <Space wrap>
          <Input
            allowClear
            value={searchText}
            prefix={<SearchOutlined />}
            placeholder="Search leads by name, ID, university, email"
            onChange={(event) => setSearchText(event.target.value)}
            style={{ width: 300 }}
          />
          <Button
            icon={<ReloadOutlined />}
            loading={loading}
            onClick={loadLeads}
          >
            Refresh
          </Button>
        </Space>
      </Space>

      {error && (
        <Alert
          showIcon
          closable
          type="error"
          message={error}
          onClose={() => setError("")}
          style={{ marginBottom: 16 }}
        />
      )}

      <div
        style={{
          border: "1px solid #f0f0f0",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "16px 24px",
            borderBottom: "1px solid #f0f0f0",
            fontWeight: 600,
          }}
        >
          {filteredLeads.length} study abroad{" "}
          {filteredLeads.length === 1 ? "lead" : "leads"}
        </div>
        <Table
          rowKey={(record) => record.leadId || record.email}
          columns={columns}
          dataSource={filteredLeads}
          loading={loading}
          scroll={{ x: true }}
          bordered
          pagination={{
            current: currentPage,
            pageSize,
            showSizeChanger: true,
            pageSizeOptions: ["10", "20", "50", "100"],
            showTotal: (total, range) =>
              `${range[0]}–${range[1]} of ${total} leads`,
            onChange: (page, size) => {
              setCurrentPage(size !== pageSize ? 1 : page);
              setPageSize(size);
            },
          }}
          locale={{
            emptyText: searchText
              ? "No study abroad leads match your search."
              : "No study abroad leads found.",
          }}
        />
      </div>
    </StudyAbroadAdminLayout>
  );
};

export default StudyAbroadLeads;
