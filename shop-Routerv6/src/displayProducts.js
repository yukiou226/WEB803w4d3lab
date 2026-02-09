import { useState, useMemo } from "react";
import { Modal, Container, Row, Col, Card, Button, Form } from "react-bootstrap";
import { faPlusCircle, faMinusCircle, faInfoCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "bootstrap/dist/css/bootstrap.min.css";

function getSortedProducts(products, sortOption) {
    const copy = [...products];
    switch (sortOption) {
        case "lowest":
            return copy.sort((a, b) => a.price - b.price);
        case "highest":
            return copy.sort((a, b) => b.price - a.price);
        case "normal":
        default:
            return copy.sort((a, b) => a.id - b.id);
    }
}

export default function DisplayProducts(props) {
    const [show, setShow] = useState(false);
    const [activeProduct, setActiveProduct] = useState({});
    const [sortOption, setSortOption] = useState("normal");

    const handleClose = () => setShow(false);
    const handleShow = (product) => {
        setShow(true);
        setActiveProduct(product);
    };

    const handleSortChange = (e) => {
        setSortOption(e.target.value);
    };

    const sortedProducts = useMemo(
        () => getSortedProducts(props.products, sortOption),
        [props.products, sortOption]
    );

    return (
        <Container className="py-4">
            <Form.Group className="mb-4">
                <Form.Label className="me-2">Sort by:</Form.Label>
                <Form.Select
                    value={sortOption}
                    onChange={handleSortChange}
                    style={{ width: "auto", display: "inline-block" }}
                    aria-label="Sort products"
                >
                    <option value="normal">Normal</option>
                    <option value="lowest">Lowest</option>
                    <option value="highest">Highest</option>
                </Form.Select>
            </Form.Group>
            <Row xs={1} md={2} lg={4} className="g-4">
        {sortedProducts.map(product => (
                <Col key={product.id}>
                    <Card className="h-100">
                        <Card.Body>
                            <Card.Title>{product.desc}</Card.Title>
                            <p className="text-primary fw-bold mb-2">${product.price.toFixed(2)}</p>
                            <div
                                className="product-image-wrap mb-3"
                                role="button"
                                onClick={() => handleShow(product)}
                                onKeyDown={(e) => e.key === 'Enter' && handleShow(product)}
                                tabIndex={0}
                            >
                                <img
                                    src={product.image}
                                    width="150"
                                    alt={product.desc}
                                    className="img-fluid rounded cursor-pointer"
                                />
                                <span className="product-info-hint">
                                    <FontAwesomeIcon icon={faInfoCircle} /> Click for details
                                </span>
                            </div>
                            <div className="d-flex align-items-center flex-wrap gap-2">
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    className="btn-icon"
                                    onClick={() => props.onDecrement(product)}
                                    aria-label="Decrease quantity"
                                >
                                    <FontAwesomeIcon icon={faMinusCircle} className="fa-lg" />
                                </Button>
                                <span id={`qty-${product.id}`} className="px-3 py-2 border rounded d-inline-block">
                                    {product.value}
                                </span>
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    className="btn-icon"
                                    onClick={() => props.onIncrement(product)}
                                    aria-label="Increase quantity"
                                >
                                    <FontAwesomeIcon icon={faPlusCircle} className="fa-lg" />
                                </Button>
                                <span className="text-muted small">Quantity</span>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            ))}
            </Row>

        <Modal show={show} onHide={handleClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>{activeProduct.desc}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <img
                    src={activeProduct.image}
                    width="350"
                    alt={activeProduct.desc}
                    className="d-block mx-auto mb-3 img-fluid rounded"
                />
                <p className="mb-0"><strong>Description:</strong> {activeProduct.desc}</p>
                {activeProduct.price != null && (
                    <p className="mt-2 mb-0"><strong>Price:</strong> ${activeProduct.price.toFixed(2)}</p>
                )}
            </Modal.Body>
        </Modal>
        </Container>
    )
}