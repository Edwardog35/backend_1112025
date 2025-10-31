
USE kids4kids;


INSERT INTO CATEGORIES (id, category) VALUES
(1, 'chaquetas'),
(2, 'pantalones'),
(3, 'zapatillas'),
(4, 'polerones'),
(5, 'vestidos'),
(6, 'camisas'),
(7, 'faldas'),
(8, 'buzos'),
(9, 'sandalias');

INSERT INTO SIZES (id, size) VALUES
(1, 'new born'),
(2, '0 a 3 meses'),
(3, '3 a 6 meses'),
(4, '6 a 9 meses'),
(5, '9 a 12 meses'),
(6, '12 a 18 meses'),
(7, '18 a 24 meses'),
(8, '1 años'),
(9, '2 años'),
(10, '3 años');

INSERT INTO STATES (id, state) VALUES
(1, 'sin detalle'),
(2, 'poco uso'),
(3, 'como nuevo');

INSERT INTO GENDERS (id, gender) VALUES
(1, 'Masculino'),
(2, 'Femenino'),
(3, 'Unisex');


INSERT INTO USERS (id, name, lastname, phone, email, password_hash, is_active, role, login_attempts, created_at, updated_at) VALUES
('770e8400-e29b-41d4-a716-446655440001', 'Juan', 'Pérez', '+56912345678', 'juan.perez@test.cl', '$2b$10$examplehash123456789012', true, 'user', 0, NOW(), NOW()),
('770e8400-e29b-41d4-a716-446655440002', 'María', 'González', '+56987654321', 'maria.gonzalez@test.cl', '$2b$10$examplehash123456789012', true, 'user', 0, NOW(), NOW()),
('770e8400-e29b-41d4-a716-446655440003', 'Carlos', 'López', '+56911223344', 'carlos.lopez@test.cl', '$2b$10$examplehash123456789012', true, 'premium', 0, NOW(), NOW()),
('770e8400-e29b-41d4-a716-446655440004', 'Ana', 'Martínez', '+56955667788', 'ana.martinez@test.cl', '$2b$10$examplehash123456789012', true, 'user', 0, NOW(), NOW()),
('770e8400-e29b-41d4-a716-446655440005', 'Pedro', 'Sánchez', '+56999887766', 'pedro.sanchez@test.cl', '$2b$10$examplehash123456789012', true, 'user', 0, NOW(), NOW()),
('770e8400-e29b-41d4-a716-446655440006', 'Laura', 'Rodríguez', '+56944332211', 'laura.rodriguez@test.cl', '$2b$10$examplehash123456789012', true, 'premium', 0, NOW(), NOW()),
('770e8400-e29b-41d4-a716-446655440007', 'Diego', 'Fernández', '+56966778899', 'diego.fernandez@test.cl', '$2b$10$examplehash123456789012', true, 'user', 0, NOW(), NOW()),
('770e8400-e29b-41d4-a716-446655440008', 'Sofía', 'García', '+56922334455', 'sofia.garcia@test.cl', '$2b$10$examplehash123456789012', true, 'user', 0, NOW(), NOW()),
('770e8400-e29b-41d4-a716-446655440009', 'Miguel', 'Torres', '+56977889900', 'miguel.torres@test.cl', '$2b$10$examplehash123456789012', true, 'admin', 0, NOW(), NOW()),
('770e8400-e29b-41d4-a716-446655440010', 'Elena', 'Ramírez', '+56933445566', 'elena.ramirez@test.cl', '$2b$10$examplehash123456789012', true, 'developer', 0, NOW(), NOW());


INSERT INTO PRODUCTS (id, name, description, outstanding, quantity, price, available, category, state, gender, size, created_at, updated_at) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'chaqueta invierno niño', 'Chaqueta térmica impermeable para niños, con forro polar interior y capucha desmontable.', true, 4, 35000, true, 1, 3, 1, 1, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440002', 'pantalón jeans niña', 'Jeans elasticados para niñas, corte slim fit, color azul oscuro.', false, 6, 22000, true, 2, 2, 2, 2, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440003', 'zapatillas deportivas unisex', 'Zapatillas deportivas livianas, con suela antideslizante y ventilación.', true, 10, 28000, true, 3, 1, 3, 3, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440004', 'polerón niño', 'Polerón de algodón con cierre frontal y bolsillos, ideal para días fríos de otoño e invierno.', false, 5, 18000, true, 4, 3, 1, 4, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440005', 'vestido niña verano', 'Vestido de algodón fresco, estampado floral, ideal para niñas en días soleados.', true, 3, 25000, true, 5, 2, 2, 5, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440006', 'camisa manga larga niño', 'Camisa de algodón 100%, color celeste, con botones al frente y bolsillo lateral.', false, 7, 21000, true, 6, 1, 1, 6, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440007', 'falda plisada niña', 'Falda plisada en tela ligera, color rosado pastel, con elástico ajustable en la cintura.', true, 4, 19000, true, 7, 3, 2, 7, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440008', 'buzo deportivo unisex', 'Conjunto deportivo de dos piezas (chaqueta + pantalón), material respirable, ideal para actividad física.', false, 8, 30000, true, 8, 2, 3, 8, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440009', 'chaqueta jeans niña', 'Chaqueta de mezclilla clásica, resistente y con bolsillos frontales, tallas 6 a 10 años.', true, 5, 27000, true, 1, 1, 2, 9, NOW(), NOW()),
('550e8400-e29b-41d4-a716-446655440010', 'sandalias verano unisex', 'Sandalias cómodas con ajuste de velcro, suela antideslizante, disponibles en tallas 25 a 30.', false, 12, 15000, true, 9, 3, 3, 10, NOW(), NOW());


INSERT INTO CARTS (id, user_id) VALUES
('880e8400-e29b-41d4-a716-446655440001', '770e8400-e29b-41d4-a716-446655440001'),
('880e8400-e29b-41d4-a716-446655440002', '770e8400-e29b-41d4-a716-446655440002'),
('880e8400-e29b-41d4-a716-446655440003', '770e8400-e29b-41d4-a716-446655440003'),
('880e8400-e29b-41d4-a716-446655440004', '770e8400-e29b-41d4-a716-446655440004'),
('880e8400-e29b-41d4-a716-446655440005', '770e8400-e29b-41d4-a716-446655440005'),
('880e8400-e29b-41d4-a716-446655440006', '770e8400-e29b-41d4-a716-446655440006'),
('880e8400-e29b-41d4-a716-446655440007', '770e8400-e29b-41d4-a716-446655440007'),
('880e8400-e29b-41d4-a716-446655440008', '770e8400-e29b-41d4-a716-446655440008'),
('880e8400-e29b-41d4-a716-446655440009', '770e8400-e29b-41d4-a716-446655440009'),
('880e8400-e29b-41d4-a716-446655440010', '770e8400-e29b-41d4-a716-446655440010');

-- 5. Insertamos UN producto en CADA carrito (10 items de carrito)
INSERT INTO CART_ITEMS (id, cart_id, product_id, quantity) VALUES
('990e8400-e29b-41d4-a716-446655440001', '880e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 1),
('990e8400-e29b-41d4-a716-446655440002', '880e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002', 1),
('990e8400-e29b-41d4-a716-446655440003', '880e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003', 1),
('990e8400-e29b-41d4-a716-446655440004', '880e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440004', 1),
('990e8400-e29b-41d4-a716-446655440005', '880e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440005', 1),
('990e8400-e29b-41d4-a716-446655440006', '880e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440006', 1),
('990e8400-e29b-41d4-a716-446655440007', '880e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440007', 1),
('990e8400-e29b-41d4-a716-446655440008', '880e8400-e29b-41d4-a716-446655440008', '550e8400-e29b-41d4-a716-446655440008', 1),
('990e8400-e29b-41d4-a716-446655440009', '880e8400-e29b-41d4-a716-446655440009', '550e8400-e29b-41d4-a716-446655440009', 1),
('990e8400-e29b-41d4-a716-446655440010', '880e8400-e29b-41d4-a716-446655440010', '550e8400-e29b-41d4-a716-446655440010', 1);

-- 6. Insertamos 10 ÓRDENES (una por cada carrito/usuario)
INSERT INTO ORDERS (id, cart_id, status, total, created_at) VALUES
('aa0e8400-e29b-41d4-a716-446655440001', '880e8400-e29b-41d4-a716-446655440001', 'completed', 35000, NOW()),
('aa0e8400-e29b-41d4-a716-446655440002', '880e8400-e29b-41d4-a716-446655440002', 'completed', 22000, NOW()),
('aa0e8400-e29b-41d4-a716-446655440003', '880e8400-e29b-41d4-a716-446655440003', 'completed', 28000, NOW()),
('aa0e8400-e29b-41d4-a716-446655440004', '880e8400-e29b-41d4-a716-446655440004', 'completed', 18000, NOW()),
('aa0e8400-e29b-41d4-a716-446655440005', '880e8400-e29b-41d4-a716-446655440005', 'completed', 25000, NOW()),
('aa0e8400-e29b-41d4-a716-446655440006', '880e8400-e29b-41d4-a716-446655440006', 'pending', 21000, NOW()),
('aa0e8400-e29b-41d4-a716-446655440007', '880e8400-e29b-41d4-a716-446655440007', 'pending', 19000, NOW()),
('aa0e8400-e29b-41d4-a716-446655440008', '880e8400-e29b-41d4-a716-446655440008', 'pending', 30000, NOW()),
('aa0e8400-e29b-41d4-a716-446655440009', '880e8400-e29b-41d4-a716-446655440009', 'shipped', 27000, NOW()),
('aa0e8400-e29b-41d4-a716-446655440010', '880e8400-e29b-41d4-a716-446655440010', 'shipped', 15000, NOW());

-- 7. Insertamos 10 ITEMS DE ORDEN (uno por cada orden)
INSERT INTO ORDER_ITEMS (id, order_id, product_id, price, quantity) VALUES
('bb0e8400-e29b-41d4-a716-446655440001', 'aa0e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 35000, 1),
('bb0e8400-e29b-41d4-a716-446655440002', 'aa0e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002', 22000, 1),
('bb0e8400-e29b-41d4-a716-446655440003', 'aa0e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003', 28000, 1),
('bb0e8400-e29b-41d4-a716-446655440004', 'aa0e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440004', 18000, 1),
('bb0e8400-e29b-41d4-a716-446655440005', 'aa0e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440005', 25000, 1),
('bb0e8400-e29b-41d4-a716-446655440006', 'aa0e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440006', 21000, 1),
('bb0e8400-e29b-41d4-a716-446655440007', 'aa0e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440007', 19000, 1),
('bb0e8400-e29b-41d4-a716-446655440008', 'aa0e8400-e29b-41d4-a716-446655440008', '550e8400-e29b-41d4-a716-446655440008', 30000, 1),
('bb0e8400-e29b-41d4-a716-446655440009', 'aa0e8400-e29b-41d4-a716-446655440009', '550e8400-e29b-41d4-a716-446655440009', 27000, 1),
('bb0e8400-e29b-41d4-a716-446655440010', 'aa0e8400-e29b-41d4-a716-446655440010', '550e8400-e29b-41d4-a716-446655440010', 15000, 1);