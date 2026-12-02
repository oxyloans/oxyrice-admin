import { useCallback, useEffect, useState } from "react";
import {
  App,
  Button,
  Col,
  ConfigProvider,
  Empty,
  Form,
  Input,
  Modal,
  Row,
  Skeleton,
  Space,
  Table,
  Tag,
  Typography,
} from "antd";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import AdminPanelLayout from "../components/AdminPanelLayout";
import {
  getSilverMakingCharges,
  saveSilverMakingCharge,
} from "../api/silverMakingChargesApi";
import "./SilverMakingCharges.css";

const { Paragraph, Text, Title } = Typography;

const DECIMAL_PATTERN = /^\d+(\.\d{1,2})?$/;

const preventInvalidNumberKeys = (event) => {
  if (["e", "E", "+", "-"].includes(event.key)) {
    event.preventDefault();
  }
};

const validateGrams = (_, value) => {
  const raw = value === undefined || value === null ? "" : String(value).trim();
  if (!raw) {
    return Promise.reject(new Error("Please enter the silver weight in grams"));
  }
  const num = Number(raw);
  if (Number.isNaN(num) || num <= 0) {
    return Promise.reject(new Error("Grams must be greater than 0"));
  }
  if (!DECIMAL_PATTERN.test(raw)) {
    return Promise.reject(new Error("Use up to 2 decimal places (e.g. 10.5)"));
  }
  return Promise.resolve();
};

const validateMakingAmount = (_, value) => {
  const raw = value === undefined || value === null ? "" : String(value).trim();
  if (!raw) {
    return Promise.reject(new Error("Please enter the making amount"));
  }
  const num = Number(raw);
  if (Number.isNaN(num) || num < 0) {
    return Promise.reject(new Error("Making amount cannot be negative"));
  }
  if (!DECIMAL_PATTERN.test(raw)) {
    return Promise.reject(
      new Error("Use up to 2 decimal places (e.g. 250.50)"),
    );
  }
  return Promise.resolve();
};

const getResponseMessage = (data) => {
  if (!data) return "";
  if (typeof data === "string") return data.trim();
  return data.message || data.msg || data.statusMessage || data.error || "";
};

const getErrorMessage = (error) =>
  getResponseMessage(error?.response?.data) || error?.message || "";

const formatNumber = (value) => {
  const num = Number(value);
  if (Number.isNaN(num)) return "0";
  return num.toLocaleString("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
};

function SilverMakingChargesContent() {
  const { message } = App.useApp();
  const [form] = Form.useForm();
  const [charges, setCharges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCharge, setEditingCharge] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const loadCharges = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getSilverMakingCharges();
      const list = Array.isArray(response.data)
        ? response.data
        : Array.isArray(response.data?.data)
          ? response.data.data
          : [];
      setCharges(list);
    } catch (error) {
      setCharges([]);
      const errorMsg = getErrorMessage(error);
      if (errorMsg) message.error(errorMsg);
    } finally {
      setLoading(false);
    }
  }, [message]);

  useEffect(() => {
    loadCharges();
  }, [loadCharges]);

  const openCreateModal = () => {
    setEditingCharge(null);
    form.resetFields();
    setModalOpen(true);
  };

  const openEditModal = (record) => {
    setEditingCharge(record);
    form.setFieldsValue({
      grams: record.grams,
      makingAmount: record.makingAmount,
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;
    setModalOpen(false);
    setEditingCharge(null);
    form.resetFields();
  };

  const handleSave = async ({ grams, makingAmount }) => {
    const nextGrams = Number(grams);
    const nextMakingAmount = Number(makingAmount);

    if (
      editingCharge &&
      Number(editingCharge.grams) === nextGrams &&
      Number(editingCharge.makingAmount) === nextMakingAmount
    ) {
      message.info("No changes made");
      closeModal();
      return;
    }

    setSaving(true);
    try {
      const response = await saveSilverMakingCharge({
        id: editingCharge?.id,
        grams: nextGrams,
        makingAmount: nextMakingAmount,
      });
      const successMsg = getResponseMessage(response?.data);
      if (successMsg) {
        message.success(successMsg);
      }
      setModalOpen(false);
      setEditingCharge(null);
      form.resetFields();
      await loadCharges();
    } catch (error) {
      const errorMsg = getErrorMessage(error);
      if (errorMsg) {
        message.error(errorMsg);
      }
    } finally {
      setSaving(false);
    }
  };

  const columns = [
    {
      title: "S.No",
      key: "serialNumber",
    
      align: "center",
      render: (_, __, index) => (currentPage - 1) * pageSize + index + 1,
    },
     {
      title: "ID",
      dataIndex: "id",
      key: "id",
      align: "center",
      render: (id) => (
        <Text type="secondary" copyable={{ text: id }} style={{ fontSize: 12 }}>
          {id?.slice(-4) || "—"}
        </Text>
      ),
    },
    {
      title: "Grams",
      dataIndex: "grams",
      key: "grams",
      align: "center",
      sorter: (a, b) => Number(a.grams) - Number(b.grams),
      render: (grams) => (
        <Tag color="cyan" style={{ fontWeight: 600, fontSize: 13 }}>
          {formatNumber(grams)} g
        </Tag>
      ),
    },
    {
      title: "Making Amount (₹)",
      dataIndex: "makingAmount",
      key: "makingAmount",
      align: "center",
      sorter: (a, b) => Number(a.makingAmount) - Number(b.makingAmount),
      render: (amount) => (
        <Text strong style={{ color: "#138a72", fontSize: 14 }}>
          ₹{formatNumber(amount)}
        </Text>
      ),
    },
   
    {
      title: "Actions",
      key: "actions",
   
      align: "center",
      render: (_, record) => (
        <Button
          size="small"
          icon={<EditOutlined />}
          style={{ borderColor: "#008cba", color: "#008cba" }}
          aria-label={`Edit ${record.grams} grams charge`}
          onClick={() => openEditModal(record)}
        >
          Edit
        </Button>
      ),
    },
  ];

  return (
    <main className="silver-making-charges-page mx-auto max-w-7xl rounded-2xl bg-white p-3 sm:p-5 lg:p-6">
      <Row
        gutter={[12, 12]}
        align="middle"
        justify="space-between"
        className="silver-making-charges-header"
      >
        <Col flex="auto">
          <Title level={3} className="!mb-1 !text-slate-900">
            Silver Making Charges
          </Title>
          <Paragraph type="secondary" className="!mb-0">
            Add and update silver weight (grams) and making charge amounts.
          </Paragraph>
        </Col>
        <Col flex="none">
          <Space size={8}>
            {/* <Button
              size="middle"
              icon={<ReloadOutlined />}
              loading={loading}
              onClick={loadCharges}
            >
              {screens.xs ? "" : "Refresh"}
            </Button> */}
            <Button
              type="primary"
              size="middle"
              icon={<PlusOutlined />}
              onClick={openCreateModal}
            >
              Add Charge
            </Button>
          </Space>
        </Col>
      </Row>

      <div className="silver-making-charges-table-wrap">
        {loading && charges.length === 0 ? (
          <Skeleton active paragraph={{ rows: 5 }} />
        ) : (
          <Table
            rowKey="id"
            columns={columns}
            dataSource={charges}
            loading={loading}
            scroll={{ x: true }}
            onChange={(pagination) => {
              setCurrentPage(pagination.current || 1);
              setPageSize(pagination.pageSize || 10);
            }}
            pagination={{
              current: currentPage,
              pageSize,
              showSizeChanger: charges.length > 10,
              pageSizeOptions: ["10", "20", "50"],
              showTotal: (total) =>
                `${total} ${total === 1 ? "record" : "records"}`,
            }}
            locale={{
              emptyText: (
                <Empty description="No silver making charges found">
                  <Button type="primary" onClick={openCreateModal}>
                    Add First Charge
                  </Button>
                </Empty>
              ),
            }}
          />
        )}
      </div>

      <Modal
        title={
          editingCharge
            ? "Update Silver Making Charge"
            : "Add Silver Making Charge"
        }
        open={modalOpen}
        onCancel={closeModal}
        okText={editingCharge ? "Update" : "Save"}
        cancelText="Cancel"
        confirmLoading={saving}
        maskClosable={!saving}
        closable={!saving}
        centered
        width={460}
        okButtonProps={{
          htmlType: "submit",
          form: "silver-making-charge-form",
        }}
        destroyOnClose
      >
        <Paragraph type="secondary" style={{ marginBottom: 16 }}>
          {editingCharge
            ? "Update the grams and making amount for this record."
            : "Enter the silver weight in grams and the corresponding making amount."}
        </Paragraph>
        <Form
          id="silver-making-charge-form"
          form={form}
          layout="vertical"
          requiredMark={false}
          validateTrigger={["onBlur", "onSubmit"]}
          onFinish={handleSave}
        >
          <Form.Item
            name="grams"
            label="Grams"
            rules={[{ validator: validateGrams }]}
          >
            <Input
              autoFocus
              allowClear
              type="number"
              inputMode="decimal"
              size="middle"
              step="any"
              placeholder="e.g. 10"
              suffix="g"
              onKeyDown={preventInvalidNumberKeys}
            />
          </Form.Item>

          <Form.Item
            name="makingAmount"
            label="Making Amount"
            style={{ marginBottom: 8 }}
            rules={[{ validator: validateMakingAmount }]}
          >
            <Input
              allowClear
              type="number"
              inputMode="decimal"
              size="middle"
              step="any"
              placeholder="e.g. 500"
              prefix="₹"
              onKeyDown={preventInvalidNumberKeys}
            />
          </Form.Item>
        </Form>
      </Modal>
    </main>
  );
}

export default function SilverMakingCharges() {
  return (
    <AdminPanelLayout>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#008cba",
            colorInfo: "#008cba",
            colorSuccess: "#1ab394",
            borderRadius: 10,
            controlHeight: 40,
          },
          components: {
            Button: { fontWeight: 600 },
          },
        }}
      >
        <App>
          <SilverMakingChargesContent />
        </App>
      </ConfigProvider>
    </AdminPanelLayout>
  );
}
