import React, { useState, useEffect, useRef } from "react";
import {
  Table,
  Spin,
  Empty,
  Button,
  Typography,
  message,
  Modal,
  Select,
  Input,
  Divider,
  DatePicker,
  Space,
  Alert,
  Tag,
  Timeline,
} from "antd";
import { useNavigate, useSearchParams } from "react-router-dom";
import axiosInstance from "../../../core/config/axiosInstance";
import CompaniesLayout from "../components/CompaniesLayout";
import BASE_URL from "../../../core/config/Config";
import dayjs from "dayjs";
import { Form } from "antd";
import {
  PlusOutlined,
  FileTextOutlined,
  SearchOutlined,
  TrophyOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  FilePdfOutlined,
  MessageOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import "antd/dist/reset.css";

const getValidComments = (items) =>
  (Array.isArray(items) ? items : []).filter(
    (item) => typeof item?.comments === "string" && item.comments.trim()
  );

const sortComments = (items, direction = "desc") =>
  [...getValidComments(items)].sort((a, b) => {
    const aTime = Date.parse(a.createdAt) || 0;
    const bTime = Date.parse(b.createdAt) || 0;
    return (direction === "asc" ? aTime - bTime : bTime - aTime)
      || String(a.id).localeCompare(String(b.id));
  });

const formatCommentDate = (value) =>
  value && dayjs(value).isValid()
    ? dayjs(value).format("DD MMM YYYY, hh:mm A")
    : "—";

const resolveResumeUrl = (value, userId) => {
  if (typeof value !== "string" || !value.trim()) return "";
  const url = value.trim();
  if (/^https:\/\//i.test(url)) return url;
  // Reconstruct filename-only signed URLs using the confirmed userId/fileName S3 key.
  // Do not change the signature query string or insert an extra null folder.
  if (!userId || /^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith("//")) return "";
  return `https://oxybricksv1test.s3.ap-south-1.amazonaws.com/${encodeURIComponent(userId)}/${url.replace(/^\/+/, "")}`;
};


// Keep the complete S3 signature intact, including every query parameter.
const getGoogleViewerUrl = (url) =>
  `https://docs.google.com/gview?url=${encodeURIComponent(url)}&embedded=true`;

const { Title, Text } = Typography;
const { Option } = Select;

// Pass currentAdminName from your existing authenticated admin profile.
// Do not hardcode a staff name or trust this client value for server authorization.
const GetAllJobs = ({ currentAdminName = "" } = {}) => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  // One list, two server-side filter values. Read old tab links for compatibility.
  const filterValue = searchParams.get("applicationFilter") ?? searchParams.get("tab");
  const viewMode = filterValue === "comments" ? "comments" : "all";
  const commentsOnly = viewMode === "comments";

  // Independent server-side pagination for the commented-applications filter.
  const [commentApplications, setCommentApplications] = useState([]);
  const [commentsPage, setCommentsPage] = useState(0);
  const [commentsPageSize, setCommentsPageSize] = useState(10);
  const [commentsSortDirection, setCommentsSortDirection] = useState("desc");
  const [commentsTotalElements, setCommentsTotalElements] = useState(0);
  const [commentsLoading, setCommentsLoading] = useState(false);
  const [commentsError, setCommentsError] = useState("");
  const [commentsRefreshKey, setCommentsRefreshKey] = useState(0);

  // A single centered comments popup handles both viewing and adding comments.
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [commentsModalOpen, setCommentsModalOpen] = useState(false);
  const [history, setHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState("");
  const [historySort, setHistorySort] = useState("desc");
  const [historySource, setHistorySource] = useState("all");
  const [historyRefreshKey, setHistoryRefreshKey] = useState(0);
  const [showAddComment, setShowAddComment] = useState(false);
  const [commentAuthor, setCommentAuthor] = useState("");
  const [commentText, setCommentText] = useState("");
  const [savingComment, setSavingComment] = useState(false);
  const savingRef = useRef(false);
  const adminName = typeof currentAdminName === "string" ? currentAdminName.trim() : "";

  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pagination (server-side)
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [totalElements, setTotalElements] = useState(0);

  // Search
  const [searchText, setSearchText] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [dateFiltered, setDateFiltered] = useState(false);
  const [dateCount, setDateCount] = useState(0);

  // Cover letter modal
  const [openCover, setOpenCover] = useState(false);
  const [coverText, setCoverText] = useState("");

  // Resume modal
  const [resumeModal, setResumeModal] = useState(false);
  const [resumeUrl, setResumeUrl] = useState("");


  const handleCloseResumeModal = () => {
    setResumeModal(false);
    setResumeUrl("");
  };

  // Round modal
  const [roundModal, setRoundModal] = useState(false);
  const [roundJobId, setRoundJobId] = useState(null);
  const [roundLoading, setRoundLoading] = useState(false);
  const [roundForm] = Form.useForm();

  const openRoundModal = (id) => {
    setRoundJobId(id);
    roundForm.resetFields();
    setRoundModal(true);
  };

  const submitRound = async (values) => {
    setRoundLoading(true);
    try {
      await axiosInstance.patch(
        `${BASE_URL}/marketing-service/campgin/job-applications/rounds`,
        { ...values, jobAppliedId: roundJobId }
      );
      message.success("Round added successfully");
      setCommentsRefreshKey((key) => key + 1);
      setRoundModal(false);
    } catch {
      message.error("Failed to add round");
    } finally {
      setRoundLoading(false);
    }
  };

  // Job detail modal
  const [jobDetailModal, setJobDetailModal] = useState(false);
  const [jobDetail, setJobDetail] = useState(null);

  // Result modal
  const [resultModal, setResultModal] = useState(false);
  const [resultLoading, setResultLoading] = useState(false);
  const [resultData, setResultData] = useState(null);

  useEffect(() => {
    if (viewMode === "all" && !searchFiltered && !dateFiltered) {
      fetchJobs(page, pageSize);
    }
    // Keep existing search/date handlers responsible for filtered data.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewMode, page, pageSize]);

  const fetchJobs = async (pg = 0, size = 20) => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(
        `${BASE_URL}/marketing-service/campgin/getuserandallusersappliedjobs?page=${pg}&size=${size}`
      );
      const data = res.data;
      const list = data?.content || [];
      setJobs(list);
      setFilteredJobs(list);
      setTotalElements(data?.totalElements || 0);
      setPage(data?.number ?? pg);
      setPageSize(data?.size ?? size);
    } catch {
      message.error("Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  const [searchCount, setSearchCount] = useState(0);
  const [searchFiltered, setSearchFiltered] = useState(false);
  const [clientPage, setClientPage] = useState(1);

  const handleSearch = async (text) => {
    const val = (text || "").trim();
    if (!val) {
      setSearchFiltered(false);
      setSearchCount(0);
      // restore paginated list
      fetchJobs(0, pageSize);
      return;
    }
    setLoading(true);
    try {
      const res = await axiosInstance.get(
        `${BASE_URL}/marketing-service/campgin/searchAppliedJobs?search=${encodeURIComponent(val)}`
      );
      const list = res.data?.data || [];
      setFilteredJobs(list);
      setSearchCount(res.data?.count ?? list.length);
      setSearchFiltered(true);
      setClientPage(1);
    } catch {
      message.error("Search failed");
    } finally {
      setLoading(false);
    }
  };

  const fetchByDate = async (start, end) => {
    if (!start || !end) return;
    setDateFiltered(true);
    setLoading(true);
    try {
      const res = await axiosInstance.get(
        `${BASE_URL}/marketing-service/campgin/searchAppliedJobsByDate?startDate=${start.format("YYYY-MM-DD")}&endDate=${end.format("YYYY-MM-DD")}`
      );
      const list = res.data?.data || [];
      setJobs(list);
      setFilteredJobs(list);
      setTotalElements(list.length);
      setDateCount(res.data?.count ?? list.length);
      setClientPage(1);
    } catch {
      message.error("Failed to fetch jobs by date");
    } finally {
      setLoading(false);
    }
  };

  const clearDateFilter = () => {
    setStartDate(null);
    setEndDate(null);
    setDateFiltered(false);
    setDateCount(0);
    setSearchFiltered(false);
    setSearchCount(0);
    setSearchText("");
    fetchJobs(0, pageSize);
  };

  const openCoverLetter = (text) => {
    setCoverText(text || "");
    setOpenCover(true);
  };

  const openViewResult = async (atsScoreViewerId) => {
    if (!atsScoreViewerId) {
      message.warning("No exam result available for this applicant.");
      return;
    }
    setResultData(null);
    setResultModal(true);
    setResultLoading(true);
    try {
      const res = await axiosInstance.get(
        `${BASE_URL}/marketing-service/campgin/answers-info-of-applied-job?atsScoreViewerId=${atsScoreViewerId}`
      );
      if (res.data?.success) {
        setResultData(res.data.data);
      } else {
        message.error("Failed to load result");
        setResultModal(false);
      }
    } catch {
      message.error("Error fetching result");
      setResultModal(false);
    } finally {
      setResultLoading(false);
    }
  };

  const isSearchActive = searchFiltered || dateFiltered;

  const handleApplicationFilterChange = (value) => {
    if (value === viewMode) return;
    setPage(0);
    setClientPage(1);
    setCommentsPage(0);
    const next = new URLSearchParams(searchParams);
    next.delete("tab");
    next.set("applicationFilter", value);
    setSearchParams(next);
  };

  useEffect(() => {
    if (viewMode !== "comments") return;
    const controller = new AbortController();
    let active = true;
    setCommentsLoading(true);
    setCommentsError("");
    (async () => {
      try {
        const res = await axiosInstance.get(
          `${BASE_URL}/marketing-service/campgin/applied-jobs-with-comments?page=${commentsPage}&size=${commentsPageSize}&sortDirection=${commentsSortDirection}`,
          { signal: controller.signal }
        );
        if (!active) return;
        setCommentApplications(Array.isArray(res.data?.content) ? res.data.content : []);
        setCommentsTotalElements(res.data?.totalElements ?? 0);
      } catch (error) {
        if (!active || controller.signal.aborted) return;
        setCommentsError(error.response?.status === 403
          ? "You do not have permission to view applicant comments."
          : "Failed to load applications with comments.");
      } finally {
        if (active) setCommentsLoading(false);
      }
    })();
    return () => {
      active = false;
      controller.abort();
    };
  }, [viewMode, commentsPage, commentsPageSize, commentsSortDirection, commentsRefreshKey]);

  const openComments = (application, add = false) => {
    setSelectedApplication(application);
    setHistorySource(viewMode);
    setHistory(viewMode === "comments" ? getValidComments(application.comments) : []);
    setHistoryLoading(!add && viewMode === "all");
    setHistoryError("");
    setHistorySort("desc");
    setCommentAuthor(adminName);
    setCommentText("");
    setShowAddComment(add);
    setCommentsModalOpen(true);
  };

  const closeComments = () => {
    if (savingRef.current) return;
    setCommentsModalOpen(false);
    setSelectedApplication(null);
    setHistory([]);
    setHistoryError("");
    setHistoryLoading(false);
    setCommentAuthor("");
    setCommentText("");
    setShowAddComment(false);
  };

  const selectedApplicationId = selectedApplication?.id;

  // Fetch history only when viewing comments, never when adding a new comment.
  useEffect(() => {
    if (!commentsModalOpen || showAddComment || historySource !== "all" || !selectedApplicationId) return;
    const controller = new AbortController();
    let active = true;
    setHistoryLoading(true);
    setHistoryError("");
    (async () => {
      try {
        const res = await axiosInstance.get(
          `${BASE_URL}/marketing-service/campgin/interview-rounds/${selectedApplicationId}`,
          { signal: controller.signal }
        );
        if (!active) return;
        if (res.data?.status !== true) {
          throw new Error("Unable to load comments");
        }
        setHistory(getValidComments(res.data.data));
      } catch (error) {
        if (active && !controller.signal.aborted) {
          setHistoryError("Unable to load comments history.");
        }
      } finally {
        if (active) setHistoryLoading(false);
      }
    })();
    return () => {
      active = false;
      controller.abort();
    };
  }, [commentsModalOpen, showAddComment, selectedApplicationId, historySource, historyRefreshKey]);

  const saveApplicationComment = async () => {
    const name = commentAuthor.trim();
    const value = commentText.trim();
    if (!name) {
      message.warning("Please enter your name.");
      return;
    }
    if (!value) {
      message.warning("Please enter a comment.");
      return;
    }
    if (!selectedApplicationId) {
      message.error("Application is unavailable.");
      return;
    }
    if (savingRef.current) return;
    savingRef.current = true;
    setSavingComment(true);
    try {
      const res = await axiosInstance.patch(
        `${BASE_URL}/marketing-service/campgin/job-applications/rounds`,
        {
          jobAppliedId: selectedApplicationId,
          // This is a display name supplied by the commenter; the server must
          // independently authenticate the admin and enforce audit identity.
          takenBy: name,
          comments: value,
          roundName: null,
          score: null,
        }
      );
      if (res.data?.status !== true) {
        throw new Error(res.data?.message || "Failed to save comment.");
      }
      // Return to the list after saving; history is available via View Comments.
      setCommentsModalOpen(false);
      setSelectedApplication(null);
      setHistory([]);
      setHistoryError("");
      setHistoryLoading(false);
      setCommentAuthor("");
      setCommentText("");
      setShowAddComment(false);
      setCommentsPage(0);
      setCommentsRefreshKey((key) => key + 1);
      message.success("Comment saved successfully.");
    } catch (error) {
      message.error(error.response?.data?.message || error.message || "Failed to save comment.");
    } finally {
      savingRef.current = false;
      setSavingComment(false);
    }
  };

  // Keep every row control within its column on narrow laptop screens.
  const compactButtonStyle = {
    height: "auto",
    minHeight: 26,
    padding: "3px 5px",
    whiteSpace: "normal",
    lineHeight: 1.2,
    overflowWrap: "anywhere",
  };

  const stackedColumnStyle = {
    display: "flex",
    flexDirection: "column",
    gap: 5,
    width: "100%",
    minWidth: 0,
  };

  const commentActionsColumn = {
    title: "Comments",
    key: "commentActions",
    align: "center",
    render: (_, record) => (
      <div style={stackedColumnStyle}>
        <Button
          block
          size="small"
          type="primary"
          icon={<PlusOutlined />}
          style={compactButtonStyle}
          onClick={() => openComments(record, true)}
        >
          Add Comment
        </Button>
        <Button
          block
          size="small"
          icon={<MessageOutlined />}
          style={compactButtonStyle}
          onClick={() => openComments(record)}
        >
          View Comments
        </Button>
      </div>
    ),
  };

  const columns = [
    {
      title: "S.NO",
      key: "serial",
      align: "center",

      render: (_text, _record, index) =>
        isSearchActive
          ? (clientPage - 1) * pageSize + index + 1
          : page * pageSize + index + 1,
    },
    {
      title: "Applicant",
      key: "applicant",
      align: "left",
      // Preserve the existing all-applications applied-date sort now that
      // the date is displayed inside the Applicant column.
      sorter: (a, b) => (Date.parse(a.appliedAt) || 0) - (Date.parse(b.appliedAt) || 0),
      defaultSortOrder: "descend",
      render: (_, record) => (
        <Space direction="vertical" size={3} style={{ width: "100%", minWidth: 0, overflowWrap: "anywhere" }}>
          <Text strong style={{ fontSize: 14 }}>{record.userName || "—"}</Text>
          <Text style={{ fontSize: 14 }}>{record.mobileNumber || "—"}</Text>
          <Text style={{ fontSize: 14 }}>{record.noticePeriod || "—"}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>
            Applied: {record.appliedAt && dayjs(record.appliedAt).isValid()
              ? dayjs(record.appliedAt).format("YYYY-MM-DD")
              : "N/A"}
          </Text>
        </Space>
      ),
    },
    {
      title: "Job Title",
      dataIndex: "jobTitle",
      key: "jobTitle",
      align: "left",
      render: (value) => (
        <Text style={{ whiteSpace: "normal", overflowWrap: "anywhere", wordBreak: "break-word" }}>
          {value || "—"}
        </Text>
      ),
    },
    {
      title: "Documents / Result",
      key: "documents",
      align: "center",
      render: (_, record) => {
        const fullUrl = resolveResumeUrl(record.resumeUrl, record.userId);
        return (
          <div style={stackedColumnStyle}>
            <Button
              block
              size="small"
              icon={<FileTextOutlined />}
              style={compactButtonStyle}
              onClick={() => openCoverLetter(record.coverLetter)}
            >
              Cover Letter
            </Button>
            <Button
              block
              size="small"
              icon={<FilePdfOutlined />}
              disabled={!fullUrl}
              style={{
                ...compactButtonStyle,
                ...(fullUrl ? { color: "#008cba", borderColor: "#008cba" } : {}),
              }}
              onClick={() => {
                if (!fullUrl) return;
                setResumeUrl(fullUrl);
                setResumeModal(true);
              }}
            >
              {fullUrl ? "View Resume" : "Resume N/A"}
            </Button>
            <Button
              block
              size="small"
              icon={<TrophyOutlined />}
              style={{
                ...compactButtonStyle,
                background: "#08979c",
                borderColor: "#08979c",
                color: "#fff",
              }}
              onClick={() => openViewResult(record.atsScoreViewerId)}
            >
              View Result
            </Button>
          </div>
        );
      },
    },
    {
      title: "Contact Details",
      key: "contactDetails",
      align: "left",
      render: (_, record) => {
        const mj = record.marketingJobs || {};
        return (
          <Space direction="vertical" size={4} style={{ width: "100%", minWidth: 0, textAlign: "left", overflowWrap: "anywhere" }}>
            <Text strong style={{ fontSize: 14 }}>{mj.contactPersonName || "—"}</Text>
            <Text style={{ fontSize: 14 }}>{mj.contactPersonRole || "—"}</Text>
            <Text style={{ fontSize: 14 }}>{mj.contactPersonEmail || "—"}</Text>
            <Text strong style={{ fontSize: 14, color: "#008cba" }}>{mj.hideCompanyName || "—"}</Text>
          </Space>
        );
      },
    },
    commentActionsColumn,
    // {
    //   title: "Rounds",
    //   key: "actions",
    //   align: "center",

    //   render: (_, record) => (
    //     <div style={{ display: "flex", flexDirection: "row", gap: 6, justifyContent: "center", flexWrap: "nowrap" }}>
    //       <Button
    //         size="small"
    //         style={{ background: "#008cba", borderColor: "#008cba", color: "#fff", whiteSpace: "nowrap" }}
    //         onClick={() => openRoundModal(record.id)}
    //       >
    //         Add
    //       </Button>
    //       <Button
    //         size="small"
    //         style={{ background: "#f0ad4e", borderColor: "#f0ad4e", color: "#fff", whiteSpace: "nowrap" }}
    //         onClick={() => navigate(`/admin/interview-rounds/${record.id}`)}
    //       >
    //         View
    //       </Button>
    //     </div>
    //   ),
    // },
  ];

  // Reuse the existing applicant, resume, cover letter, contacts and result columns.
  // Do not use the existing local applied-date sorter on the server-paginated comments filter.
  const commentsColumns = [
    ...columns.filter((column) => column.key !== "commentActions").map((column) => {
      if (column.key === "serial") {
        return {
          ...column,
          render: (_, __, index) => commentsPage * commentsPageSize + index + 1,
        };
      }
      if (column.key === "applicant") {
        return { ...column, sorter: undefined, defaultSortOrder: undefined };
      }
      return column;
    }),
    {
      title: "Total Comments",
      key: "totalComments",
      align: "center",
      render: (_, record) => record.totalComments ?? getValidComments(record.comments).length,
    },
    commentActionsColumn,
  ];

  const activeColumnWidths = commentsOnly
    ? { serial: "6%", applicant: "19%", jobTitle: "18%", documents: "17%", contactDetails: "19%", totalComments: "7%", commentActions: "14%" }
    : { serial: "6%", applicant: "22%", jobTitle: "20%", documents: "17%", contactDetails: "20%", commentActions: "15%" };

  const wrapCellStyle = {
    whiteSpace: "normal",
    overflowWrap: "anywhere",
    wordBreak: "break-word",
    verticalAlign: "middle",
  };

  const responsiveColumns = (commentsOnly ? commentsColumns : columns).map((column) => ({
    ...column,
    width: activeColumnWidths[column.key],
    onCell: () => ({ style: wrapCellStyle }),
    onHeaderCell: () => ({ style: wrapCellStyle }),
  }));

  const handleCommentsTableChange = (pagination) => {
    const size = pagination.pageSize || commentsPageSize;
    if (size !== commentsPageSize) {
      setCommentsPageSize(size);
      setCommentsPage(0);
    } else {
      setCommentsPage((pagination.current || 1) - 1);
    }
  };

  return (
    <CompaniesLayout>
      <div className="p-4 sm:p-6 md:p-8 min-h-screen">
        <div className="flex flex-wrap gap-3 justify-between items-center mb-4 max-w-full mx-auto">
          <Title level={3} className="!m-0">
            All Users Applied Jobs
          </Title>
          <Button
            style={{ backgroundColor: "#008cba", color: "#f7f7f7", borderColor: "#008cba" }}
            icon={<PlusOutlined />}
            href="/admin/jobsmanage"
          >
            Add Job
          </Button>
        </div>

        {/* One toolbar and one table. The dropdown selects which API supplies the rows. */}
        <div className="w-full min-w-0 mx-auto">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
              marginBottom: 12,
            }}
          >
            <Space wrap>
              <Select
                aria-label="Filter applications"
                value={viewMode}
                onChange={handleApplicationFilterChange}
                style={{ width: 225 }}
                options={[
                  { value: "all", label: "All Applications" },
                  { value: "comments", label: "Applications with Comments" },
                ]}
              />
              <span>Show</span>
              <Select
                aria-label="Entries per page"
                value={commentsOnly ? commentsPageSize : pageSize}
                style={{ width: 85 }}
                onChange={(value) => {
                  if (commentsOnly) {
                    setCommentsPageSize(value);
                    setCommentsPage(0);
                  } else {
                    setPageSize(value);
                    setPage(0);
                    setClientPage(1);
                  }
                }}
                options={(commentsOnly ? [10, 20, 30, 40, 50, 100] : [10, 20, 30, 40])
                  .map((value) => ({ value, label: value }))}
              />
              <span>entries</span>
            </Space>

            <Space wrap>
              {commentsOnly ? (
                <Select
                  aria-label="Sort by latest comment date"
                  value={commentsSortDirection}
                  style={{ width: 165 }}
                  onChange={(value) => {
                    setCommentsSortDirection(value);
                    setCommentsPage(0);
                  }}
                  options={[
                    { value: "desc", label: "Newest first" },
                    { value: "asc", label: "Oldest first" },
                  ]}
                />
              ) : (
                <>
                  <DatePicker
                    placeholder="Start date"
                    value={startDate}
                    onChange={(date) => {
                      setStartDate(date);
                      if (!date) clearDateFilter();
                      else if (endDate) fetchByDate(date, endDate);
                    }}
                    allowClear
                    style={{ width: 140 }}
                  />
                  <DatePicker
                    placeholder="End date"
                    value={endDate}
                    disabledDate={(date) => startDate && date.isBefore(startDate, "day")}
                    onChange={(date) => {
                      setEndDate(date);
                      if (!date) clearDateFilter();
                      else if (startDate) fetchByDate(startDate, date);
                    }}
                    allowClear
                    style={{ width: 140 }}
                  />
                  <Input
                    placeholder="Search by name,title,mobile number"
                    value={searchText}
                    allowClear
                    prefix={<SearchOutlined />}
                    onChange={(event) => {
                      const value = event.target.value;
                      setSearchText(value);
                      handleSearch(value);
                    }}
                    style={{ width: 280, maxWidth: "100%" }}
                  />
                </>
              )}
              <Button
                icon={<ReloadOutlined />}
                loading={commentsOnly ? commentsLoading : loading}
                onClick={() => {
                  if (commentsOnly) {
                    setCommentsRefreshKey((key) => key + 1);
                  } else if (searchFiltered && searchText.trim()) {
                    handleSearch(searchText);
                  } else if (dateFiltered && startDate && endDate) {
                    fetchByDate(startDate, endDate);
                  } else {
                    fetchJobs(page, pageSize);
                  }
                }}
              >
                Refresh
              </Button>
            </Space>
          </div>

          {commentsOnly && commentsError && (
            <Alert
              type="error"
              showIcon
              message={commentsError}
              style={{ marginBottom: 12 }}
              action={
                <Button size="small" onClick={() => setCommentsRefreshKey((key) => key + 1)}>
                  Retry
                </Button>
              }
            />
          )}

          <Table
            key={viewMode}
            columns={responsiveColumns}
            size="small"
            tableLayout="fixed"
            dataSource={commentsOnly
              ? (commentsError ? [] : commentApplications)
              : filteredJobs}
            rowKey="id"
            loading={commentsOnly ? commentsLoading : loading}
            pagination={
              commentsOnly
                ? {
                    current: commentsPage + 1,
                    pageSize: commentsPageSize,
                    total: commentsError ? 0 : commentsTotalElements,
                    showSizeChanger: false,
                    showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} applications`,
                  }
                : isSearchActive
                  ? {
                      current: clientPage,
                      pageSize,
                      total: filteredJobs.length,
                      showSizeChanger: false,
                      showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} jobs`,
                      onChange: (newPage) => setClientPage(newPage),
                    }
                  : {
                      current: page + 1,
                      pageSize,
                      total: totalElements,
                      showSizeChanger: false,
                      showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} applied jobs`,
                      onChange: (newPage) => setPage(newPage - 1),
                    }
            }
            onChange={commentsOnly ? handleCommentsTableChange : undefined}
            locale={{
              emptyText: <Empty description={
                commentsOnly
                  ? (commentsError ? "Unable to load applications." : "No applications with comments found.")
                  : "No jobs found."
              } />,
            }}
            // Only narrow mobile/tablet containers below this width may scroll.
            scroll={{ x: 720 }}
            style={{ width: "100%" }}
            bordered
          />
        </div>

        {/* Add Comment shows only two fields; View Comments shows history. */}
        <Modal
          title={showAddComment
            ? "Add Comment"
            : <Space><MessageOutlined style={{ color: "#008cba" }} /><span>Applicant Comments</span></Space>}
          open={commentsModalOpen}
          onCancel={closeComments}
          centered
          width={showAddComment ? 480 : 760}
          maskClosable={!savingComment}
          keyboard={!savingComment}
          closable={!savingComment}
          footer={showAddComment
            ? [
                <Button key="cancel" onClick={closeComments} disabled={savingComment}>Cancel</Button>,
                <Button
                  key="save"
                  type="primary"
                  loading={savingComment}
                  disabled={!commentAuthor.trim() || !commentText.trim()}
                  onClick={saveApplicationComment}
                >
                  Save Comment
                </Button>,
              ]
            : [
                <Button key="close" onClick={closeComments}>Close</Button>,
                <Button
                  key="add"
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={() => {
                    setHistoryLoading(false);
                    setCommentAuthor(adminName);
                    setCommentText("");
                    setShowAddComment(true);
                  }}
                >
                  Add Comment
                </Button>,
              ]}
        >
          {selectedApplication && (showAddComment ? (
            <Form layout="vertical" requiredMark={false} style={{ marginTop: 12 }}>
              <Form.Item label="Name" required>
                <Input
                  value={commentAuthor}
                  onChange={(event) => setCommentAuthor(event.target.value)}
                  placeholder="Enter your name"
                  disabled={savingComment}
                />
              </Form.Item>
              <Form.Item label="Comments" required style={{ marginBottom: 0 }}>
                <Input.TextArea
                  rows={4}
                  value={commentText}
                  onChange={(event) => setCommentText(event.target.value)}
                  placeholder="Enter comments"
                  disabled={savingComment}
                />
              </Form.Item>
            </Form>
          ) : (
            <>
              <div style={{ padding: 14, borderRadius: 8, background: "#f5f7fa", marginBottom: 16 }}>
                <Text strong style={{ fontSize: 16 }}>{selectedApplication.userName || "—"}</Text>
                <div style={{ marginTop: 4 }}>{selectedApplication.jobTitle || "—"} · {selectedApplication.mobileNumber || "—"}</div>
                <div style={{ marginTop: 8 }}>
                  {selectedApplication.applicationStatus && <Tag>{selectedApplication.applicationStatus}</Tag>}
                  <Tag color="blue">{history.length} comments</Tag>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 16 }}>
                <Text strong>Comments History</Text>
                <Select
                  value={historySort}
                  onChange={setHistorySort}
                  style={{ width: 145 }}
                  options={[{ value: "desc", label: "Newest first" }, { value: "asc", label: "Oldest first" }]}
                />
              </div>
              <div style={{ maxHeight: "40vh", minHeight: 80, overflowY: "auto", padding: "8px 8px 0 4px" }}>
                {historyLoading ? (
                  <div style={{ textAlign: "center", padding: 24 }}><Spin /></div>
                ) : historyError ? (
                  <Alert type="error" showIcon message={historyError}
                    action={<Button size="small" onClick={() => { setHistorySource("all"); setHistoryRefreshKey((key) => key + 1); }}>Retry</Button>}
                  />
                ) : history.length === 0 ? (
                  <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No comments yet." />
                ) : (
                  <Timeline
                    items={sortComments(history, historySort).map((item) => ({
                      color: "#008cba",
                      children: (
                        <div key={item.id} style={{ padding: "0 0 6px" }}>
                          <Space wrap size={8}>
                            <Text strong>{item.takenBy || "Unknown author"}</Text>
                            <Text type="secondary" style={{ fontSize: 12 }}>{formatCommentDate(item.createdAt)}</Text>
                          </Space>
                          <div style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", marginTop: 6 }}>{item.comments}</div>
                          {(item.roundName || item.score) && (
                            <Space wrap style={{ marginTop: 6 }}>
                              {item.roundName && <Tag>{item.roundName}</Tag>}
                              {item.score && <Tag>Score: {item.score}</Tag>}
                            </Space>
                          )}
                        </div>
                      ),
                    }))}
                  />
                )}
              </div>
            </>
          ))}
        </Modal>

        {/* Add Round Modal */}
        <Modal
          title="Add Interview Round"
          open={roundModal}
          onCancel={() => setRoundModal(false)}
          onOk={() => roundForm.submit()}
          okText="Submit"
          confirmLoading={roundLoading}
        >
          <Form form={roundForm} layout="vertical" onFinish={submitRound}>
            <Form.Item name="roundName" label="Round Name" rules={[{ required: true, message: "Required" }]}>
              <Input placeholder="e.g. HR Round" />
            </Form.Item>
            <Form.Item name="takenBy" label="Taken By" rules={[{ required: true, message: "Required" }]}>
              <Input placeholder="Interviewer name" />
            </Form.Item>
            <Form.Item name="score" label="Score">
              <Input placeholder="e.g. 8/10" />
            </Form.Item>
            <Form.Item name="comments" label="Comments">
              <Input.TextArea rows={3} placeholder="Any comments..." />
            </Form.Item>
          </Form>
        </Modal>

        {/* Resume Modal — Google Docs Viewer, for PDF and Word preview. */}
        <Modal
          title={<Space><FilePdfOutlined style={{ color: "#008cba", fontSize: 18 }} /><span>Applicant Resume</span></Space>}
          open={resumeModal}
          onCancel={handleCloseResumeModal}
          footer={[<Button key="close" onClick={handleCloseResumeModal}>Close</Button>]}
          width={900}
          centered
          styles={{ body: { padding: 0, backgroundColor: "#f9fafb" } }}
        >
          {resumeModal && resumeUrl && <GoogleResumePreview key={resumeUrl} url={resumeUrl} />}
        </Modal>

        {/* Cover Letter Modal */}
        <Modal
          title="Cover Letter"
          open={openCover}
          onCancel={() => setOpenCover(false)}
          footer={[<Button key="close" onClick={() => setOpenCover(false)}>Close</Button>]}
        >
          <div className="max-h-[50vh] overflow-auto whitespace-pre-wrap text-sm text-slate-700">
            {coverText || "N/A"}
          </div>
        </Modal>

        {/* View Result Modal */}
        <Modal
          title={
            <Space>
              <TrophyOutlined style={{ color: "#1ab394" }} />
              <span>Exam Result</span>
            </Space>
          }
          open={resultModal}
          onCancel={() => { setResultModal(false); setResultData(null); }}
          footer={[<Button key="close" onClick={() => { setResultModal(false); setResultData(null); }}>Close</Button>]}
          width={780}
        >
          {resultLoading ? (
            <div style={{ textAlign: "center", padding: 40 }}>
              <Spin tip="Loading result..." />
            </div>
          ) : resultData ? (
            <ResultView data={resultData} />
          ) : null}
        </Modal>
      </div>
    </CompaniesLayout>
  );
};

// ── Google Docs resume preview ───────────────────────────────────────────────
// This external viewer receives the temporary S3 URL and may retrieve the file.
// The iframe's load event indicates navigation, not successful document rendering.
// The app never adds a download or open-in-new-tab button.
const GoogleResumePreview = ({ url }) => {
  const [attempt, setAttempt] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const viewerUrl = getGoogleViewerUrl(url);

  useEffect(() => {
    if (!loading) return;
    const timeout = setTimeout(() => {
      setLoading(false);
      setError("Google Docs Viewer is taking too long to load. Retry or refresh the applicant list to get a fresh resume URL.");
    }, 25000);
    return () => clearTimeout(timeout);
  }, [attempt, loading]);

  const retryPreview = () => {
    setError("");
    setLoading(true);
    setAttempt((value) => value + 1);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "65vh", background: "#f9fafb" }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
        flexWrap: "wrap",
        padding: "8px 12px",
        background: "#fff",
        borderBottom: "1px solid #e8e8e8",
      }}>
        <Text type="secondary" style={{ fontSize: 12 }}>
          Blank preview? Retry, or refresh the application list for a new signed link.
        </Text>
        <Button
          size="small"
          icon={<ReloadOutlined />}
          onClick={retryPreview}
        >
          Retry Preview
        </Button>
      </div>

      {error && (
        <Alert
          type="warning"
          showIcon
          message={error}
          style={{ margin: 8 }}
          closable
          onClose={() => setError("")}
        />
      )}

      <div style={{ flex: 1, minHeight: 0, position: "relative", overflow: "hidden" }}>
        {loading && (
          <div style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "#f9fafb",
            zIndex: 1,
            pointerEvents: "none",
          }}>
            <Spin size="large" />
            <Text type="secondary" style={{ marginTop: 12 }}>
              Loading resume preview...
            </Text>
          </div>
        )}

        <iframe
          key={attempt}
          src={viewerUrl}
          title="Applicant Resume"
          referrerPolicy="no-referrer"
          width="100%"
          height="100%"
          style={{ border: "none", display: "block", backgroundColor: "#fff" }}
          onLoad={() => {
            // Cross-origin iframe loading does not prove that Google fetched the resume.
            setLoading(false);
          }}
          onError={() => {
            setLoading(false);
            setError("Unable to open Google Docs Viewer. Retry using a valid resume URL.");
          }}
        />
      </div>
    </div>
  );
};

// ── Result View Component ──────────────────────────────────────────────────────
const ResultView = ({ data }) => {
  const { examAttempt, atsHistory, isEligible } = data;

  const correctCount = examAttempt?.examQuestions?.filter((q) => {
    const correct = (q.openAiAnswer || []).sort().join(",").toUpperCase();
    const user = (q.userAnswer || "").toUpperCase().split(",").map((a) => a.trim()).sort().join(",");
    return correct === user;
  }).length ?? 0;

  return (
    <div style={{ fontFamily: "inherit" }}>
      {/* Summary strip */}
      <div
        style={{
          display: "flex",
          gap: 0,
          marginBottom: 20,
          borderRadius: 8,
          overflow: "hidden",
          border: "1px solid #e8e8e8",
        }}
      >
        {[
          { label: "Score", value: `${examAttempt?.score ?? "—"} / ${examAttempt?.totalQuestions ?? "—"}` },
          { label: "Percentage", value: examAttempt?.percentage != null ? `${examAttempt.percentage}%` : "—" },
          { label: "Correct", value: `${correctCount} / ${examAttempt?.totalQuestions ?? "—"}` },
          { label: "Eligible", value: isEligible ? "Yes" : "No" },
        ].map((s, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              padding: "12px 16px",
              textAlign: "center",
              borderRight: i < 3 ? "1px solid #e8e8e8" : "none",
              background: i % 2 === 0 ? "#fafafa" : "#fff",
            }}
          >
            <div style={{ fontSize: 11, color: "#8c8c8c", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.5px" }}>
              {s.label}
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#262626" }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* ATS History */}
      {atsHistory?.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 12, color: "#8c8c8c", textTransform: "uppercase", letterSpacing: "0.5px" }}>Exam History</Text>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}>
            {atsHistory.map((h) => (
              <span
                key={h.id}
                style={{
                  fontSize: 12,
                  padding: "2px 10px",
                  borderRadius: 4,
                  border: "1px solid #d9d9d9",
                  background: "#fafafa",
                  color: "#595959",
                }}
              >
                {h.candidateExamStatus} &mdash; {dayjs(h.createdAt).format("DD MMM YYYY, hh:mm A")}
              </span>
            ))}
          </div>
        </div>
      )}

      <Divider style={{ margin: "12px 0" }} />

      {/* Questions */}
      <div style={{ maxHeight: 440, overflowY: "auto", paddingRight: 4 }}>
        {(examAttempt?.examQuestions || []).map((q, idx) => {
          const correctAnswers = (q.openAiAnswer || []).map((a) => a.toUpperCase());
          const userAnswers = (q.userAnswer || "").toUpperCase().split(",").map((a) => a.trim());
          const isCorrect = correctAnswers.sort().join(",") === userAnswers.sort().join(",");

          return (
            <div
              key={idx}
              style={{
                marginBottom: 12,
                padding: "12px 14px",
                borderRadius: 6,
                background: "#fff",
                border: "1px solid #e8e8e8",
                borderLeft: `3px solid ${isCorrect ? "#52c41a" : "#ff4d4f"}`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <Text style={{ fontSize: 13, fontWeight: 600, color: "#262626", flex: 1, paddingRight: 8 }}>
                  Q{idx + 1}. {q.question}
                </Text>
                {isCorrect
                  ? <CheckCircleOutlined style={{ color: "#52c41a", fontSize: 15, flexShrink: 0 }} />
                  : <CloseCircleOutlined style={{ color: "#ff4d4f", fontSize: 15, flexShrink: 0 }} />}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 10 }}>
                {(q.options || []).map((opt, oi) => {
                  const letter = opt.charAt(0).toUpperCase();
                  const isUserPick = userAnswers.includes(letter);
                  const isCorrectPick = correctAnswers.includes(letter);
                  const isWrongPick = isUserPick && !isCorrectPick;
                  return (
                    <div
                      key={oi}
                      style={{
                        fontSize: 12,
                        padding: "4px 10px",
                        borderRadius: 4,
                        border: `1px solid ${isCorrectPick ? "#52c41a" : isWrongPick ? "#ff4d4f" : "#e8e8e8"}`,
                        background: isCorrectPick ? "#f6ffed" : isWrongPick ? "#fff2f0" : "#fafafa",
                        color: "#262626",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      {isCorrectPick && <CheckCircleOutlined style={{ color: "#52c41a", fontSize: 11 }} />}
                      {isWrongPick && <CloseCircleOutlined style={{ color: "#ff4d4f", fontSize: 11 }} />}
                      {opt}
                    </div>
                  );
                })}
              </div>

              <div style={{ fontSize: 12, color: "#595959", display: "flex", gap: 16, flexWrap: "wrap" }}>
                <span>
                  <span style={{ color: "#8c8c8c" }}>Your answer: </span>
                  <span style={{ fontWeight: 600, color: isCorrect ? "#52c41a" : "#ff4d4f" }}>
                    {q.userAnswer || "—"}
                  </span>
                </span>
                <span>
                  <span style={{ color: "#8c8c8c" }}>Correct: </span>
                  <span style={{ fontWeight: 600, color: "#262626" }}>{(q.openAiAnswer || []).join(", ")}</span>
                </span>
                <span style={{ color: "#8c8c8c", textTransform: "capitalize" }}>{q.questionType}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GetAllJobs;





















