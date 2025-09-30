import { Form, Input, Button, Upload, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../store/store";
import { addProduct } from "../features/productSlice";

const { TextArea } = Input;

const ProductForm = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [imageFile, setImageFile] = useState<File | null>(null);

  const onFinish = (values: {
    name: string;
    price: number;
    description: string;
  }) => {
    if (!imageFile) {
      message.error("Vui lòng chọn ảnh sản phẩm!");
      return;
    }
    dispatch(addProduct({ ...values, imageFile }));
  };

  return (
    <div style={{ maxWidth: 600, marginBottom: 30 }}>
      <h3 style={{ marginBottom: 16 }}>Quản lý sản phẩm</h3>
      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item
          label="Tên sản phẩm"
          name="name"
          rules={[{ required: true, message: "Nhập tên sản phẩm" }]}
        >
          <Input placeholder="Nhập tên sản phẩm" />
        </Form.Item>

        <Form.Item
          label="Giá"
          name="price"
          rules={[{ required: true, message: "Nhập giá sản phẩm" }]}
        >
          <Input type="number" placeholder="Nhập giá sản phẩm" />
        </Form.Item>

        <Form.Item
          label="Mô tả"
          name="description"
          rules={[{ required: true, message: "Nhập mô tả sản phẩm" }]}
        >
          <TextArea placeholder="Nhập mô tả sản phẩm" rows={3} />
        </Form.Item>

        <Form.Item label="Ảnh sản phẩm" name="imageUrl">
          <Upload
            listType="picture-card"
            maxCount={1}
            beforeUpload={() => false}
            onChange={(info) => {
              if (info.fileList.length > 0) {
                const file = info.fileList[0].originFileObj as File;
                setImageFile(file);
              } else {
                setImageFile(null);
              }
            }}
          >
            <div>
              <PlusOutlined />
              <div style={{ marginTop: 8 }}>Upload</div>
            </div>
          </Upload>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Thêm sản phẩm
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default ProductForm;
