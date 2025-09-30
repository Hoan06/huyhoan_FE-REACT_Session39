import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store/store";
import { fetchProducts, deleteProduct } from "../features/productSlice";
import { Card, Button, Row, Col } from "antd";

const { Meta } = Card;

const ProductList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { products, status, error } = useSelector(
    (state: RootState) => state.products
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (status === "pending") return <p>Đang tải...</p>;
  if (status === "rejected")
    return <p style={{ color: "red" }}>Lỗi: {error}</p>;

  return (
    <Row gutter={[16, 16]}>
      {products.map((product) => (
        <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
          <Card
            hoverable
            cover={
              <img
                alt={product.name}
                src={product.imageUrl}
                style={{ height: 250, objectFit: "cover" }}
              />
            }
            actions={[
              <Button
                type="link"
                danger
                onClick={() => dispatch(deleteProduct(product.id))}
              >
                Xóa
              </Button>,
            ]}
          >
            <Meta
              title={`${product.name} - ${product.price} đ`}
              description={product.description}
            />
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default ProductList;
