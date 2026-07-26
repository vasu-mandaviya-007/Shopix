--
-- PostgreSQL database dump
--

\restrict 3bJeqo2HyTAqhskHSu6ML87pYErUeVHIRrs7Lwoyzp3A2IxsdyZlbDYriJul4MF

-- Dumped from database version 18.1
-- Dumped by pg_dump version 18.1

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: categories_category; Type: TABLE DATA; Schema: public; Owner: ecommerce_admin
--

INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('364f87b9-793c-4dc6-a329-07a69cb88dde', '2026-07-24 15:45:29.295554+05:30', '2026-07-24 15:45:29.295562+05:30', 'Mirrorless Cameras', 'mirrorless-cameras', '223dbf3c-305f-481a-8f9f-2ca697b1681b', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('e6d205c1-2f0f-4b55-a37c-d5903443652a', '2026-07-24 15:45:29.297068+05:30', '2026-07-24 15:45:29.297076+05:30', 'Point & Shoot Cameras', 'point-shoot-cameras', '223dbf3c-305f-481a-8f9f-2ca697b1681b', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('4902cd4a-ef0d-40c5-b523-296e6f932e2f', '2026-07-24 15:45:29.29941+05:30', '2026-07-24 15:45:29.29942+05:30', 'Action Cameras', 'action-cameras', '223dbf3c-305f-481a-8f9f-2ca697b1681b', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('fa7e69c5-5463-4953-8245-e2a9b25b2669', '2026-07-24 15:45:29.301864+05:30', '2026-07-24 15:45:29.301873+05:30', 'Camera Accessories', 'camera-accessories', 'd9afcac7-68a1-4516-85c6-6e7c86f02e98', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('6957c980-0003-4061-8411-a000a4e82179', '2026-07-24 15:45:29.303799+05:30', '2026-07-24 15:45:29.303808+05:30', 'Camera Lenses', 'camera-lenses', 'fa7e69c5-5463-4953-8245-e2a9b25b2669', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('caa284a3-9bd2-4f81-9255-4d0df97c404d', '2026-07-24 15:45:29.306305+05:30', '2026-07-24 15:45:29.306317+05:30', 'Tripods & Stands', 'tripods-stands', 'fa7e69c5-5463-4953-8245-e2a9b25b2669', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('b6bcb3da-4bc8-447e-81e0-e5fa789ea581', '2026-07-24 15:45:29.309044+05:30', '2026-07-24 15:45:29.309053+05:30', 'Camera Bags', 'camera-bags', 'fa7e69c5-5463-4953-8245-e2a9b25b2669', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('5ea817b1-f5d4-454d-8ddd-b6472a224ab6', '2026-07-24 15:45:29.311137+05:30', '2026-07-24 15:45:29.311146+05:30', 'Gaming Accessories', 'gaming-accessories', 'fc35b22b-1ba6-4569-8c50-75dc8fb52ddc', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('0381f968-6ad1-433c-b677-cd334a04af22', '2026-07-24 15:45:29.314119+05:30', '2026-07-24 15:45:29.314128+05:30', 'Gaming Controllers', 'gaming-controllers', '5ea817b1-f5d4-454d-8ddd-b6472a224ab6', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('2dea9561-296b-4687-9ecb-2c4722d8c3f2', '2026-03-01 01:56:09.642257+05:30', '2026-03-01 16:56:11.000613+05:30', 'Tablets', 'tablets', 'd91b0b75-e6d2-43a8-a39a-176881f51ee5', '', '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('cebf9516-1513-4dab-8d92-a935601aa90a', '2026-07-24 15:45:29.316053+05:30', '2026-07-24 15:45:29.316065+05:30', 'Gaming Headsets', 'gaming-headsets', '5ea817b1-f5d4-454d-8ddd-b6472a224ab6', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('33234dd7-5f60-4b72-913e-6ddea210b58f', '2026-03-01 15:06:56.814082+05:30', '2026-03-01 16:56:27.698685+05:30', 'Mobile Accessories', 'mobile-accessories', 'd91b0b75-e6d2-43a8-a39a-176881f51ee5', '', '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('f11f176c-29a8-4496-b128-9f2ea09b98b0', '2026-03-02 00:57:04.113462+05:30', '2026-07-24 16:00:21.893269+05:30', 'Desktops & Monitors', 'desktops-monitors', 'de419af1-c879-450b-b6d5-f335e404cc4e', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('df0ea6f9-3372-4380-a06d-56eed279b5c3', '2026-03-02 00:06:44.412618+05:30', '2026-07-24 16:00:21.898966+05:30', 'Monitors', 'monitors', 'f11f176c-29a8-4496-b128-9f2ea09b98b0', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('5f73c867-9f02-4680-a676-902cfbffd04f', '2026-03-02 01:01:04.051956+05:30', '2026-03-02 01:01:18.126786+05:30', 'All-in-One', 'all-in-one', 'f11f176c-29a8-4496-b128-9f2ea09b98b0', '', '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('691758c0-a227-441a-aa27-eb96eeaee1f9', '2026-03-02 15:58:23.353431+05:30', '2026-03-02 15:58:43.124992+05:30', 'IPhones', 'iphones', '8b37e80e-6921-473c-80f7-80bad2d1310e', '', '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('bff79d7e-86d9-4733-9ff1-554153fbdfa9', '2026-03-02 16:01:05.56953+05:30', '2026-03-02 16:01:05.569558+05:30', 'Android Phones', 'android-phones', '8b37e80e-6921-473c-80f7-80bad2d1310e', '', '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('418a6fca-5783-4c9f-9832-bdc6369de642', '2026-03-02 16:02:22.577097+05:30', '2026-03-02 16:02:22.577107+05:30', 'Feature Phones', 'feature-phones', '8b37e80e-6921-473c-80f7-80bad2d1310e', '', '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('d1cc51a4-55ae-494d-8bd4-ffb1e51b4181', '2026-03-15 00:16:01.664938+05:30', '2026-03-15 00:16:01.66495+05:30', 'Basic Laptops', 'basic-laptops', '26d8cb9e-5a42-4053-a665-a05551f60410', '', '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('e69ffabf-c0a0-4d4e-84d2-7d66e58a3ce2', '2026-07-24 15:45:29.317907+05:30', '2026-07-24 15:45:29.317916+05:30', 'Gaming Chairs', 'gaming-chairs', '5ea817b1-f5d4-454d-8ddd-b6472a224ab6', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('332aa7fe-4148-498a-b102-4aed94771e47', '2026-03-15 00:19:44.861909+05:30', '2026-03-15 00:19:44.861921+05:30', 'Thin & Light Laptops', 'thin-light-laptops', '26d8cb9e-5a42-4053-a665-a05551f60410', '', '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('b20472bb-6665-4a58-8ed9-355cf205addb', '2026-03-15 00:34:52.466276+05:30', '2026-03-15 00:34:52.466286+05:30', 'Student Laptop', 'student-laptop', '26d8cb9e-5a42-4053-a665-a05551f60410', '', '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('95b3770f-ee83-4262-a620-d5e2601bb4cc', '2026-03-15 00:35:39.342404+05:30', '2026-03-15 00:35:39.342414+05:30', '2-in-1 Laptops', '2-in-1-laptops', '26d8cb9e-5a42-4053-a665-a05551f60410', '', '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('100f68e1-13e5-468d-b46b-96c7dc3e4103', '2026-03-15 01:08:37.400619+05:30', '2026-03-15 01:08:37.400631+05:30', 'Smart Wearables', 'smart-wearables', 'd91b0b75-e6d2-43a8-a39a-176881f51ee5', '', '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('60985dcf-4a4b-4c49-96a4-277687589f3f', '2026-03-15 01:09:26.772969+05:30', '2026-03-15 01:09:26.772984+05:30', 'Smart Watches', 'smart-watches', '100f68e1-13e5-468d-b46b-96c7dc3e4103', '', '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('8c60bc4a-bd78-49d1-921e-9cb286b38e97', '2026-03-15 01:09:47.609876+05:30', '2026-03-15 01:09:47.609885+05:30', 'Fitness Bands', 'fitness-bands', '100f68e1-13e5-468d-b46b-96c7dc3e4103', '', '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('d91b0b75-e6d2-43a8-a39a-176881f51ee5', '2026-02-28 23:55:40.3827+05:30', '2026-02-28 23:55:40.382716+05:30', 'Mobiles & Tablets', 'mobiles-tablets', NULL, 'image/upload/v1775488696/ecommerce/category_image/qp2fyzd5vevddzpmm5ri.png', '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('3e204914-d98e-4a86-a67b-ec947321bf1f', '2026-03-01 02:15:14.008966+05:30', '2026-07-24 16:00:21.923205+05:30', 'ACs', 'acs', 'a0821a61-e058-4e58-b94c-eb3b10d8524f', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('492b88e4-349f-4125-8434-72b6090b9b2c', '2026-03-01 01:13:40.772403+05:30', '2026-03-01 01:13:40.772415+05:30', 'Televisions', 'televisions', NULL, 'image/upload/v1775490160/ecommerce/category_image/wbfozxa2hjxe9fqibdoq.png', '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('92b8d191-26b2-453b-a504-b7c129c627a5', '2026-03-01 00:43:08.774027+05:30', '2026-03-01 00:45:04.861032+05:30', 'Audio Devices', 'audio-devices', NULL, 'image/upload/v1775488795/ecommerce/category_image/znafizmryxju3jzwxx90.png', '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('d9afcac7-68a1-4516-85c6-6e7c86f02e98', '2026-03-01 00:33:51.892925+05:30', '2026-03-01 00:33:51.892938+05:30', 'Cameras & Accessories', 'cameras-accessories', NULL, 'image/upload/v1775488592/ecommerce/category_image/xvwhz8inq4rnq4diiymo.png', '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('fc35b22b-1ba6-4569-8c50-75dc8fb52ddc', '2026-03-01 00:27:44.311429+05:30', '2026-03-01 00:27:44.311445+05:30', 'Gaming', 'gaming', NULL, 'image/upload/v1775485944/ecommerce/category_image/l5i0tdpoer3gzvl4a5rq.png', '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('de419af1-c879-450b-b6d5-f335e404cc4e', '2026-02-28 23:25:10.525473+05:30', '2026-07-20 17:58:33.678445+05:30', 'Laptops & Computers', 'laptops-computers', NULL, 'image/upload/v1775488555/ecommerce/category_image/lqxylxozhivgqhmfitqo.png', '["Accessories", "Battery Technology", "Camera Features", "Camera Type", "Color", "Country of Brand Origin", "Country of Origin", "Display Size (In Inches)", "Display Type", "Laptop Type"]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('fb84a765-e0f1-46b5-aa40-128b8768d90f', '2026-03-15 00:16:19.698587+05:30', '2026-07-20 19:07:25.823695+05:30', 'Gaming Laptops', 'gaming-laptops', '26d8cb9e-5a42-4053-a665-a05551f60410', NULL, '["Accessories"]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('8b37e80e-6921-473c-80f7-80bad2d1310e', '2026-03-01 01:40:15.99986+05:30', '2026-07-20 22:04:30.890098+05:30', 'Smartphones', 'smartphones', 'd91b0b75-e6d2-43a8-a39a-176881f51ee5', NULL, '["Battery Capacity", "Brand Color", "Color", "Country of Origin", "Mobile Type", "Number of Cores", "OS Type", "Processor Name", "RAM", "Rear Camera", "Refresh Rate", "Screen Resolution", "Screen Type", "GPU (Graphics)", "Screen Protection"]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('26d8cb9e-5a42-4053-a665-a05551f60410', '2026-03-01 01:16:38.919723+05:30', '2026-07-24 15:03:59.316582+05:30', 'Laptops', 'laptops', 'de419af1-c879-450b-b6d5-f335e404cc4e', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('ebc3de75-7d82-4580-87ea-2e5b5e95fa8d', '2026-07-24 15:45:29.271575+05:30', '2026-07-24 15:45:29.271587+05:30', 'Smart TVs', 'smart-tvs', '492b88e4-349f-4125-8434-72b6090b9b2c', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('7c142a3b-f720-4927-b6f7-4c8c355ab5d6', '2026-07-24 15:45:29.274654+05:30', '2026-07-24 15:45:29.274676+05:30', 'Standard TVs', 'standard-tvs', '492b88e4-349f-4125-8434-72b6090b9b2c', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('2070f3ca-44c0-4677-8e49-88be411a58f4', '2026-07-24 15:45:29.277746+05:30', '2026-07-24 15:45:29.277759+05:30', 'Headphones & Earphones', 'headphones-earphones', '92b8d191-26b2-453b-a504-b7c129c627a5', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('ae0fa83d-c67e-497e-8802-11bbb2e63f85', '2026-07-24 15:45:29.279869+05:30', '2026-07-24 15:45:29.279879+05:30', 'Wired Headphones', 'wired-headphones', '2070f3ca-44c0-4677-8e49-88be411a58f4', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('24b56f14-6a62-4df1-a817-d653b7893a4c', '2026-07-24 15:45:29.281335+05:30', '2026-07-24 15:45:29.281343+05:30', 'Wireless Headphones', 'wireless-headphones', '2070f3ca-44c0-4677-8e49-88be411a58f4', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('75091442-fda2-4397-a75a-8983a19536d2', '2026-07-24 15:45:29.282752+05:30', '2026-07-24 15:45:29.28276+05:30', 'True Wireless Earbuds', 'true-wireless-earbuds', '2070f3ca-44c0-4677-8e49-88be411a58f4', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('804c9a6c-6140-439a-b284-8dee478c0870', '2026-07-24 15:45:29.285172+05:30', '2026-07-24 15:45:29.285182+05:30', 'Speakers', 'speakers', '92b8d191-26b2-453b-a504-b7c129c627a5', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('b2e5098a-fc19-4357-878d-4144d85ec96c', '2026-07-24 15:45:29.287534+05:30', '2026-07-24 15:45:29.287545+05:30', 'Bluetooth Speakers', 'bluetooth-speakers', '804c9a6c-6140-439a-b284-8dee478c0870', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('708be08c-6b80-4f3e-bb71-3a994ed2a48a', '2026-07-24 15:45:29.289408+05:30', '2026-07-24 15:45:29.289415+05:30', 'Smart Speakers', 'smart-speakers', '804c9a6c-6140-439a-b284-8dee478c0870', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('223dbf3c-305f-481a-8f9f-2ca697b1681b', '2026-07-24 15:45:29.291214+05:30', '2026-07-24 15:45:29.291232+05:30', 'Cameras', 'cameras', 'd9afcac7-68a1-4516-85c6-6e7c86f02e98', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('13b55bf1-af9c-4218-b480-ec54bb597529', '2026-07-24 15:45:29.293923+05:30', '2026-07-24 15:45:29.293933+05:30', 'DSLR Cameras', 'dslr-cameras', '223dbf3c-305f-481a-8f9f-2ca697b1681b', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('e2f7778f-e5f8-4601-b316-0ed3933fc6a0', '2026-07-24 16:00:21.927462+05:30', '2026-07-24 16:00:21.927471+05:30', 'Refrigerators', 'refrigerators', 'a0821a61-e058-4e58-b94c-eb3b10d8524f', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('52c403d8-0f48-4ceb-b674-3de2578b656f', '2026-07-24 16:00:21.928895+05:30', '2026-07-24 16:00:21.928903+05:30', 'Washing Machines', 'washing-machines', 'a0821a61-e058-4e58-b94c-eb3b10d8524f', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('6efe258a-3c49-4e10-a523-ad8914e49f06', '2026-07-24 16:00:21.930124+05:30', '2026-07-24 16:00:21.930131+05:30', 'Water Purifiers', 'water-purifiers', 'a0821a61-e058-4e58-b94c-eb3b10d8524f', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('a0821a61-e058-4e58-b94c-eb3b10d8524f', '2026-07-24 16:00:21.921221+05:30', '2026-07-24 16:00:21.921232+05:30', 'Home Appliances', 'home-appliances', NULL, 'image/upload/v1775490200/ecommerce/category_image/wj5hp4yvmk5j8sko4g3i.webp', '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('9ca96ab9-bbb5-41e2-bb9c-76a645a9645a', '2026-03-01 00:56:34.381544+05:30', '2026-07-25 17:10:41.248208+05:30', 'Networking', 'networking', 'de419af1-c879-450b-b6d5-f335e404cc4e', NULL, '[]');
INSERT INTO public.categories_category (uid, created_at, updated_at, name, slug, parent_id, category_image, filterable_specs) VALUES ('3ffd4ef3-8402-489a-a91a-bf662d5af5b7', '2026-07-24 15:06:53.771445+05:30', '2026-07-24 16:17:32.766915+05:30', 'Gaming Consoles', 'gaming-consoles', 'fc35b22b-1ba6-4569-8c50-75dc8fb52ddc', NULL, '["Brand Color", "Color", "Console Category", "Console Type", "Controller Type", "Country of Brand Origin", "HDD Capacity", "Model Series", "RAM", "Storage Capacity", "Type of Storage", "Warranty Type", "Wi-Fi Supported"]');


--
-- Data for Name: products_brand; Type: TABLE DATA; Schema: public; Owner: ecommerce_admin
--

INSERT INTO public.products_brand (uid, created_at, updated_at, name, slug, image) VALUES ('951e7106-0c74-4258-b900-61479e6716b5', '2026-04-15 01:02:07.992962+05:30', '2026-04-25 01:35:01.869181+05:30', 'Apple', 'apple', 'image/upload/v1777061112/ecommerce/brands/vhjqhnwxhssm4zrkfvgt.png');
INSERT INTO public.products_brand (uid, created_at, updated_at, name, slug, image) VALUES ('740aa094-16b4-4e36-b684-654bc8ed30cf', '2026-03-13 02:35:32.912256+05:30', '2026-04-25 01:36:37.296182+05:30', 'Google', 'google', 'image/upload/v1777061206/ecommerce/brands/loerld9x4hucavcxloh6.jpg');
INSERT INTO public.products_brand (uid, created_at, updated_at, name, slug, image) VALUES ('e7c6b253-dc46-4b7c-b897-6902d5a427ff', '2026-03-14 10:09:53.3257+05:30', '2026-04-25 01:37:17.753908+05:30', 'Lenovo', 'lenovo', 'image/upload/v1777061247/ecommerce/brands/gogj6bh4ntjztlgedc1m.png');
INSERT INTO public.products_brand (uid, created_at, updated_at, name, slug, image) VALUES ('c7c20495-2980-4eb3-85af-2e2bdd0b99f0', '2026-04-14 23:46:08.221186+05:30', '2026-04-25 01:37:42.244168+05:30', 'Sony', 'sony', 'image/upload/v1777061271/ecommerce/brands/fdpjx7au9langrdghls9.jpg');
INSERT INTO public.products_brand (uid, created_at, updated_at, name, slug, image) VALUES ('bcc98131-4a01-4627-8381-9d59788e3144', '2026-03-14 10:07:45.11712+05:30', '2026-04-25 01:38:13.191871+05:30', 'Xiaomi', 'xiaomi', 'image/upload/v1777061302/ecommerce/brands/sfcut0885qmkbg78ad69.jpg');
INSERT INTO public.products_brand (uid, created_at, updated_at, name, slug, image) VALUES ('8fdc6864-4be1-485d-be51-89dd22de2bc9', '2026-03-14 10:00:46.35796+05:30', '2026-04-25 01:38:39.961781+05:30', 'Samsung', 'samsung', 'image/upload/v1777061328/ecommerce/brands/no1p88iufbgqseqyg8pp.jpg');
INSERT INTO public.products_brand (uid, created_at, updated_at, name, slug, image) VALUES ('8871c3ce-15e6-4822-9f2b-039f5de8b5e1', '2026-03-14 10:11:05.338991+05:30', '2026-04-25 01:40:12.054323+05:30', 'Acer', 'acer', 'image/upload/v1777061421/ecommerce/brands/ofj63ayhnf3wzciouu5c.jpg');
INSERT INTO public.products_brand (uid, created_at, updated_at, name, slug, image) VALUES ('59f7b940-d981-4af0-8391-5b2853be991a', '2026-03-14 10:05:11.473492+05:30', '2026-04-25 01:40:20.455731+05:30', 'Oneplus', 'oneplus', 'image/upload/v1777061429/ecommerce/brands/mg2zk1ezitnokrznd70x.jpg');
INSERT INTO public.products_brand (uid, created_at, updated_at, name, slug, image) VALUES ('373776dc-57e0-41d1-87ed-f23e38260a1b', '2026-03-14 10:11:37.881972+05:30', '2026-04-25 01:40:28.94564+05:30', 'Hp', 'hp', 'image/upload/v1777061438/ecommerce/brands/rjazqeoyfonpdttpl27o.jpg');
INSERT INTO public.products_brand (uid, created_at, updated_at, name, slug, image) VALUES ('1797ec29-6856-4c65-bfca-a2680fdf1907', '2026-03-14 10:08:35.349053+05:30', '2026-04-25 01:40:36.152511+05:30', 'Dell', 'dell', 'image/upload/v1777061445/ecommerce/brands/pzpcf0a1t5rezm374tvm.png');
INSERT INTO public.products_brand (uid, created_at, updated_at, name, slug, image) VALUES ('0bd23f64-c652-47f6-82e2-981b0fca0bbd', '2026-03-14 10:10:30.576411+05:30', '2026-04-25 01:40:44.039229+05:30', 'Asus', 'asus', 'image/upload/v1777061453/ecommerce/brands/ocahq4dhruhjjktibq8b.jpg');
INSERT INTO public.products_brand (uid, created_at, updated_at, name, slug, image) VALUES ('21ef16ef-d295-4af3-8d56-b5a111fb58e5', '2026-07-24 18:36:38.93721+05:30', '2026-07-24 18:36:38.937226+05:30', 'Evofox', 'evofox', NULL);


--
-- Data for Name: products_product; Type: TABLE DATA; Schema: public; Owner: ecommerce_admin
--

INSERT INTO public.products_product (uid, created_at, updated_at, title, description, slug, is_active, "timestamp", brand_id, primary_category_id) VALUES ('11a76519-6fdd-4166-b079-64f3bfd0eded', '2026-03-14 10:28:40.602+05:30', '2026-03-15 01:55:56.601+05:30', 'Lenovo IdeaPad Flex 5 14ABR8 AMD Ryzen 7 Touchscreen 2-in-1 Laptop', '<p><strong>Powerful Processor</strong><br />
<br />
Powered by AMD Ryzen 7 5825U with 8 cores and 16 threads, the Lenovo IdeaPad Flex 5 14ABR8 14-Inch Windows Laptop adapts effortlessly to demanding workloads. Boosting speeds up to 4.5 GHz, it supports everything from creative projects to everyday computing with ease.<br />
<br />
<br />
<strong>Preloaded with Essential Software</strong><br />
<br />
Equipped with Windows 11 Home and Office Home 2024, this laptop is ready to tackle work and creativity from the moment it&rsquo;s powered on. Delivering convenience, this software suite supports both professional and personal needs.<br />
<br />
<br />
<strong>High-Speed Memory</strong><br />
<br />
Providing fast and efficient memory access, the soldered 16GB dual-channel RAM of this laptop keeps multiple applications running seamlessly. Enhancing overall system responsiveness, it helps maintain smooth performance during intensive use.<br />
<br />
<br />
<strong>Expandable SSD Storage</strong><br />
<br />
Offering a 512GB PCIe NVMe SSD for quick boot times and rapid file transfers, the storage of this laptop ensures a responsive computing experience. Supporting expansion up to 1TB, it meets growing data needs without compromise.<br />
<br />
<br />
<strong>Vivid Touchscreen Display</strong><br />
<br />
Delivering sharp and bright visuals, the IPS panel of this Windows laptop offers 300 nits of brightness for comfortable viewing. Moreover, supporting 10-point multi-touch, the 14-inch WUXGA touchscreen display adds an interactive dimension for productivity and creativity.<br />
<br />
<br />
<strong>Dolby-Optimised Audio</strong><br />
<br />
Producing clear, immersive sound, the front-facing stereo speakers of this laptop, paired with Dolby audio, enrich media and communication experiences. Capturing voice accurately, the dual-array microphones support crisp calls and recordings.<br />
<br />
<br />
<strong>Enhanced Privacy and Security</strong><br />
<br />
Protecting your data, the FHD webcam of this 14-inch laptop includes a physical privacy shutter, while the fingerprint reader on the palm rest allows a secure, convenient login. Moreover, strengthening device safety, the firmware TPM 2.0 safeguards sensitive information at the hardware level.<br />
<br />
<br />
<strong>Comprehensive Connectivity Options</strong><br />
<br />
Supporting Wi-Fi 6 and Bluetooth 5.3, wireless connections remain fast and reliable on this 512GB laptop. Including USB-A, USB-C with Power Delivery and DisplayPort, HDMI, and SD card reader ports, it offers versatile options for peripherals.<br />
<br />
<br />
<strong>Long-Lasting Battery</strong><br />
<br />
Providing a 52.5Wh battery with a 65W charger, this laptop supports extended usage and quick recharging cycles. Ensuring productivity on the go, it reduces downtime and keeps you connected throughout your day.<br />
<br />
<br />
<strong>Flexible Convertible Design</strong><br />
<br />
Allowing effortless switching between laptop and tablet modes, this Lenovo laptop combines functionality with style. Moreover, enhancing usability, the backlit keyboard and precise touchpad of this laptop provide comfort in any setting.</p>', 'lenovo-ideapad-flex-5-14abr8-amd-ryzen-7-touchscreen-2-in-1-laptop', true, '2026-03-14 10:28:40.602+05:30', 'e7c6b253-dc46-4b7c-b897-6902d5a427ff', '95b3770f-ee83-4262-a620-d5e2601bb4cc');
INSERT INTO public.products_product (uid, created_at, updated_at, title, description, slug, is_active, "timestamp", brand_id, primary_category_id) VALUES ('21aafb22-5027-4c30-ac95-9c8abfb54379', '2026-03-14 10:31:11.288+05:30', '2026-03-15 01:58:25.902+05:30', 'Google Pixel 10 Pro 5G', '<p><strong>Next-Gen Tensor G5 Performance</strong><br />
<br />
Running on the custom-built Google Tensor G5 chip, this Google Pixel 10 Pro 6.3-inch Android Smartphone delivers efficient processing and reliable speed. With a TPU that is powerful and a CPU that is faster, this smartphone supports advanced AI features, improved energy efficiency, and smooth multitasking.<br />
<br />
<br />
<strong>High-Speed 16GB RAM</strong><br />
<br />
With 16GB RAM, this smartphone delivers enhanced multitasking performance, ensuring faster app switching, smoother background processing, and reduced lag. Thus, demanding tasks such as gaming, editing, and streaming can run effortlessly.<br />
<br />
<br />
<strong>Ample 256GB Storage</strong><br />
<br />
Offering 256GB of internal storage, this Android smartphone provides ample space for apps, media libraries, videos, and essential files. Therefore, you can store large amounts of content without worrying about running out of space.<br />
<br />
<br />
<strong>Reliable Battery with Wireless Charging</strong><br />
<br />
Powered by a 4870mAh battery, this smartphone lasts beyond 24 hours of use. Furthermore, Extreme Battery Saver extends power up to 100 hours, making it ideal for travel or extended workdays. The Pixelsnap magnetic wireless charging adds convenience by securely snapping into place for effortless recharging.<br />
<br />
<br />
<strong>Immersive 6.3-Inch Display</strong><br />
<br />
Equipped with a 6.3-inch Super Actua display, this smartphone offers a peak brightness of 3,300 nits for excellent visibility even under direct sunlight. Consequently, movies, games, and browsing sessions appear vivid, sharp, and engaging across various lighting conditions.<br />
<br />
<br />
<strong>Powerful Pro Camera System</strong><br />
<br />
Boasting a professional-grade camera setup, this Android smartphone includes a 50&nbsp;MP wide lens, 48&nbsp;MP ultra-wide lens, and a 48 MP telephoto lens with advanced zoom capabilities. With up to 100x zoom, and 8K video recording supported by Video Boost, it ensures detailed photography and super steady video capture. Moreover, the 42&nbsp;MP autofocus front camera enhances selfies and video calls with clarity.<br />
<br />
<br />
<strong>AI and Gemini Features</strong><br />
<br />
Integrated with advanced AI and Gemini tools, this 6.3-inch smartphone supports Gemini Live, enabling natural and free-flowing conversations. Additionally, it can perform tasks across your apps, provide quick insights, and assist with brainstorming ideas, making it a highly intelligent companion.<br />
<br />
<br />
<strong>Long-Term Software Updates</strong><br />
<br />
Backed by seven years of OS and security updates along with Pixel Drops, this smartphone remains secure, up-to-date, and refreshed with new features throughout its lifecycle. Thus, it stays dependable for the long term.<br />
<br />
<br />
<strong>Seamless Cross-Device Compatibility</strong><br />
<br />
Designed for smooth integration with other devices, this Android smartphone allows easy participation in FaceTime calls when a link is shared. Moreover, RCS messaging is now supported by iPhone, making Android-to-iOS communication more seamless and engaging.<br />
<br />
<br />
<strong>Resilient and Stylish Design</strong><br />
<br />
Built with aluminium and Corning Gorilla Glass Victus 2, the Google smartphone is built to withstand everyday drops, scratches, spills, and dust. With its durable construction and elegant colour, it combines practicality with elegance. Hence, it remains reliable for daily use while exuding sophistication.</p>', 'google-pixel-10-pro-5g', true, '2026-03-14 10:31:11.288+05:30', '740aa094-16b4-4e36-b684-654bc8ed30cf', 'bff79d7e-86d9-4733-9ff1-554153fbdfa9');
INSERT INTO public.products_product (uid, created_at, updated_at, title, description, slug, is_active, "timestamp", brand_id, primary_category_id) VALUES ('4bce431d-d1a0-4248-95c5-39d2239cafd1', '2026-03-14 10:35:20.987+05:30', '2026-03-15 01:59:25.565+05:30', 'SAMSUNG Galaxy S25 Ultra 5G', '<p><strong>Powerful Performance</strong><br />
<br />
Powered by the Snapdragon 8 Elite Mobile Platform for Galaxy, the SAMSUNG S25 Ultra 6.9-Inch 5G Smartphone ensures seamless performance for all tasks. From intense gaming sessions with real-time ray tracing to lightning-fast multitasking, the 12GB RAM ensures a smooth and powerful experience.<br />
<br />
<br />
<strong>Spacious Storage</strong><br />
<br />
Featuring 256GB of internal storage, this 5G smartphone gives you ample room for all your photos, videos, apps, and files. So, whether you&#39;re storing high-definition videos or large work documents, this smartphone is ready for it all.<br />
<br />
<br />
<strong>Enhanced Camera Features</strong><br />
<br />
You can capture extraordinary shots with a 200MP wide-angle lens and an all-new 50MP Ultra Wide camera of this Galaxy S25&nbsp;Ultra smartphone. Plus, with Space Zoom, you can transition seamlessly from 1x to 100x and see the unseen. Additionally, cinematic Log Video mode enables professional-grade filming and editing.<br />
<br />
<br />
<strong>Personalised AI</strong><br />
<br />
With Galaxy AI, you can enjoy tailored suggestions and smarter task management on this smartphone. Plus, features like the Personal Data Engine ensure that your data stays private with Knox Vault encryption while offering customised insights to enhance your daily routines. Moreover, Galaxy&#39;s ProVisual Engine, powered by advanced AI tools, allows photographers to enhance their creativity at every stage, from capturing the perfect shot to setup and seamless backend editing.<br />
<br />
<br />
<strong>Immersive Display</strong><br />
<br />
Enjoy a stunning visual experience on the vibrant 6.9-inch display of this smartphone. With edge-to-edge clarity and true-to-life colours, it&rsquo;s perfect for streaming, gaming, and editing photos or videos. Whether indoors or outdoors, the screen adapts seamlessly to ensure you never miss a detail.<br />
<br />
<br />
<strong>Circle to Search</strong><br />
<br />
Discover information instantly by circling text, images, or videos on your Galaxy S25 Ultra smartphone&rsquo;s screen using your finger. Plus, you can simply circle the sound of a song, and the AI Overviews will deliver results without the hassle of switching apps.<br />
<br />
<br />
<strong>Professional Audio Editing</strong><br />
<br />
Featuring Audio Eraser, this 6.9-inch smartphone takes your video content to the next level by removing unwanted background noise. You can fine-tune your sound, whether it&rsquo;s voices, wind, or music, and create polished, share-worthy clips effortlessly.<br />
<br />
<br />
<strong>Efficient Health Tracking</strong><br />
<br />
You can keep track of your Energy Score and stay on top of your health with synced insights from your Galaxy Watch or Ring. Plus, this smartphone also allows you to analyse your sleep, activity, and heart rate for a personalised fitness journey.<br />
<br />
<br />
<strong>All-Day Battery Life</strong><br />
<br />
Thanks to mDNIe technology integrated into the custom AP, this smartphone ensures uninterrupted usage. Combined with software optimisation, the battery life is enhanced to let you stream, work, and play for hours without needing a recharge.<br />
<br />
<br />
<strong>Seamless AI Conversations</strong><br />
<br />
Whether brainstorming ideas or preparing presentations, you can use Gemini Live on this smartphone. It instantly adapts to your conversation style to provide instant, real-time responses. Additionally, you can also attach images and dive into creative collaboration effortlessly.<br />
<br />
<br />
<strong>Personalised Briefings</strong><br />
<br />
Stay organized with this smartphone&#39;s Now Brief feature, offering tailored updates and reminders to keep you on track.<br />
<br />
<br />
<strong>Durable and Sleek Design</strong><br />
<br />
Shielded by a tough titanium frame, this SAMSUNG smartphone combines sophistication with strength.</p>', 'samsung-galaxy-s25-ultra-5g', true, '2026-03-14 10:35:20.987+05:30', '8fdc6864-4be1-485d-be51-89dd22de2bc9', 'bff79d7e-86d9-4733-9ff1-554153fbdfa9');
INSERT INTO public.products_product (uid, created_at, updated_at, title, description, slug, is_active, "timestamp", brand_id, primary_category_id) VALUES ('73d9bce0-7967-4871-b01e-03741a8fce8c', '2026-03-14 10:29:52.28+05:30', '2026-03-15 01:53:27.858+05:30', 'DELL G15-5530 Intel Core i5 13th Gen Gaming Laptop with RGB Keyboard', '<p><strong>Streamlined Computing Tasks</strong><br />
<br />
Elevate your computing experience with the DELL G15-5530_5 GN5530D83M6002ORB1 Gaming Laptop, which features a 3.4GHz Intel Core i5 13th Gen processor for fast and responsive performance. Moreover, built with 16GB LPDDR5 RAM, this laptop makes multitasking a smooth and integrated part of your daily computing routine.<br />
<br />
<br />
<strong>6GB GDDR6 NVIDIA GeForce RTX 3050 Graphics Card</strong><br />
<br />
With 6GB GDDR6 memory, the NVIDIA GeForce RTX 3050 graphics card delivers high-quality graphics rendering, making it ideal for intense gaming sessions on this gaming laptop.<br />
<br />
<br />
<strong>Stunning Display</strong><br />
<br />
Sporting a 15.6-inch LED-backlit display, where detailed details and vibrant colours converge for an engaging computing experience, this laptop lets you experience visual brilliance. Moreover, with a refresh rate that can reach up to 120Hz, this laptop eliminates motion blur during action-packed scenes to offer smooth visuals.<br />
<br />
<br />
<strong>Dual Tuned Speakers with Dolby Audio Technology</strong><br />
<br />
Integrated with two tuned speakers with Dolby Audio technology, this 15.6-inch laptop creates an engaging and dynamic audio atmosphere. Therefore, you can experience the rush of adrenaline as you navigate gaming worlds with precision, picking up on every virtual footstep and gunshot.<br />
<br />
<br />
<strong>4-Zone RGB Backlit Keyboard</strong><br />
<br />
The 4-zone RGB backlit keyboard of this gaming laptop offers a tactile and responsive feel, providing you with the precise control needed for competitive gaming.<br />
<br />
<br />
<strong>1TB M.2 PCIe NVMe SSD</strong><br />
<br />
Housing a substantial 1TB M.2 PCIe NVMe SSD, this laptop is geared towards rapid data retrieval, offering reduced loading times and improved system responsiveness.<br />
<br />
<br />
<strong>720p HD Webcam</strong><br />
<br />
Elevate your gaming streams and online interactions with this laptop&#39;s 720p HD webcam, which ensures enhanced video quality that brings clarity and vibrancy to your virtual presence.<br />
<br />
<br />
<strong>Windows 11 OS</strong><br />
<br />
Running on the Windows 11 operating system, this laptop offers a user-friendly platform with efficient performance, enhancing the overall computing experience.<br />
<br />
<br />
<strong>Reliable Battery Life</strong><br />
<br />
Running on a dependable lithium-ion battery, this laptop offers an extended battery life of up to 5 hours, making it a reliable device for users with demanding computing needs.<br />
<br />
<br />
<strong>Multiple Connectivity Options</strong><br />
<br />
Sporting three USB 3.2 Type-C ports, an HDMI 2.1 port, a 3.5mm AUX port, and an RJ45 port, this DELL laptop enables you to connect a wide range of devices and peripherals. You can stay seamlessly connected with its integrated Bluetooth wireless card, ensuring an uninterrupted level of communication. Additionally, this laptop ensures a smooth online experience by offering uninterrupted internet access through its IEEE 802.11a/b/g/n/ac/ax Wi-Fi.</p>', 'dell-g15-5530-intel-core-i5-13th-gen-gaming-laptop-with-rgb-keyboard', true, '2026-03-14 10:29:52.28+05:30', '1797ec29-6856-4c65-bfca-a2680fdf1907', 'fb84a765-e0f1-46b5-aa40-128b8768d90f');
INSERT INTO public.products_product (uid, created_at, updated_at, title, description, slug, is_active, "timestamp", brand_id, primary_category_id) VALUES ('8abfe004-b8fa-4075-87da-ae4f33c52507', '2026-03-14 10:32:04.389+05:30', '2026-03-15 01:57:18.944+05:30', 'SAMSUNG Galaxy S25 5G', '<p><strong>High-Performance Powerhouse</strong><br />
<br />
Built with the Snapdragon 8 Elite Mobile Platform for Galaxy, the SAMSUNG S25 6.2-Inch 5G Smartphone ensures blazing-fast performance for multitasking, gaming, and more. Moreover, with Vulkan optimisation and real-time ray tracing, you can immerse yourself in lifelike gaming experiences. Combined with 12GB of RAM, this phone handles everything from productivity apps to high-intensity games seamlessly.<br />
<br />
<br />
<strong>Ample Storage</strong><br />
<br />
Including 256GB of internal storage, this Galaxy S25 smartphone offers abundant space for all your photos, videos, and apps. You can save your favourite movies, large project files, and more without worrying about running out of room.<br />
<br />
<br />
<strong>Precision Cameras</strong><br />
<br />
Designed with a 50MP wide-angle lens, 12MP ultra-wide camera, and 10MP telephoto with 3x optical zoom, this smartphone takes photography to the next level. Moreover, its Object-aware Engine adapts to lighting environments, capturing perfect portraits with natural skin tones and textures.<br />
<br />
<br />
<strong>AI That Understands You</strong><br />
<br />
Featuring Galaxy AI, this 5G smartphone transforms your smartphone experience. You can manage daily tasks effortlessly with natural conversation commands. For instance, you can ask it to organise your schedule or draft a text, and let the AI do the heavy lifting. Furthermore, with Galaxy&#39;s ProVisual Engine - a suite of AI-powered tools - photographers can unlock unparalleled creative freedom, seamlessly enhancing every step from capturing shots to setup and backend editing.<br />
<br />
<br />
<strong>Effortless Task Completion</strong><br />
<br />
Press and hold the side button of your Galaxy S25 to access Google Gemini on your smartphone for streamlined multitasking. From brainstorming ideas to preparing presentations with attached images, Gemini Live adapts to your needs in real time.<br />
<br />
<br />
<strong>Circle to Search</strong><br />
<br />
Circle any object on your phone&rsquo;s screen - images, videos, or text, and get instant results with Google&rsquo;s Circle to Search feature. You can also identify a song just by circling it with the help of AI.<br />
<br />
<br />
<strong>Studio-Quality Audio Editing</strong><br />
<br />
Supporting Audio Eraser, this 6.2-inch smartphone allows you to enhance your audio recordings by removing background noise, whether it&rsquo;s voices, music, or wind. This is ideal for creating professional-grade videos and podcasts.<br />
<br />
<br />
<strong>AI-Powered Highlight Reels</strong><br />
<br />
Highlight Reel mode makes editing effortless. The Galaxy S25 smartphone can automatically trim your videos into concise, action-packed clips with AI-detecting key moments, so your content is always ready to share.<br />
<br />
<br />
<strong>Personalised Health Tracking</strong><br />
<br />
Track your fitness and well-being with the Energy Score feature. You can also sync your Galaxy Watch or Ring with your smartphone to monitor sleep, activity, and heart rate, and receive tailored coaching to help you meet your health goals.<br />
<br />
<br />
<strong>Stay Organised with Now Brief</strong><br />
<br />
Including Now Brief, this smartphone keeps you informed throughout the day with personalised updates and reminders to help you stay on track with your priorities.<br />
<br />
<br />
<strong>Sleek and Durable Design</strong><br />
<br />
Wrapped in a lightweight aluminium frame, this SAMSUNG smartphone pairs style with strength. Plus, its IP68 water and dust resistance rating makes it a reliable companion for all your adventures, whether you&rsquo;re on a rainy hike or at the beach.</p>', 'samsung-galaxy-s25-5g', true, '2026-03-14 10:32:04.389+05:30', '8fdc6864-4be1-485d-be51-89dd22de2bc9', 'bff79d7e-86d9-4733-9ff1-554153fbdfa9');
INSERT INTO public.products_product (uid, created_at, updated_at, title, description, slug, is_active, "timestamp", brand_id, primary_category_id) VALUES ('01777bcb-cdf2-4159-832d-ab1f777433df', '2026-03-14 10:35:51.113+05:30', '2026-03-15 01:48:54.768+05:30', 'OnePlus Nord CE5 5G', '<p><strong>Effortless Performance</strong><br />
<br />
Integrated with the MediaTek Dimensity 8350 Apex chipset, this OnePlus Nord CE5 6.77-inch 5G Smartphone runs on a powerful octa-core processor clocked up to 3.35GHz. Hence, whether navigating intense games or managing multiple apps, performance remains consistently fast and reliable.<br />
<br />
<br />
<strong>Responsive RAM Experience</strong><br />
<br />
Backed by 8GB LPDDR5X RAM, this smartphone handles multitasking with ease. Therefore, moving between video streaming, social apps, and productivity tools feels fluid and interruption-free.<br />
<br />
<br />
<strong>Spacious Storage</strong><br />
<br />
Packed with 128GB of internal memory, this 6.77-inch smartphone offers ample room for your files, photos, and applications. Thus, there&rsquo;s no need to frequently delete content to make space for more.<br />
<br />
<br />
<strong>Long-Lasting Power</strong><br />
<br />
Equipped with a 7100mAh graphene-reinforced battery, this 5G smartphone delivers extended hours of usage. As a result, daily streaming, gaming, and browsing are supported with fewer interruptions for charging.<br />
<br />
<br />
<strong>Smooth AMOLED Visuals</strong><br />
<br />
Boasting a 6.77-inch AMOLED screen with a 120Hz refresh rate, this 8GB smartphone delivers rich colours, sharp clarity, and ultra-smooth visuals. Hence, everything from videos to social feeds appears bright and immersive.<br />
<br />
<br />
<strong>Advanced Camera Setup</strong><br />
<br />
Featuring a 50MP Sony LYT-600 main camera with OIS and RAW HDR in this smartphone, every image benefits from superior detail and depth. Additionally, the 8MP ultra-wide lens enhances versatility by capturing broader landscapes with vibrant results.<br />
<br />
<br />
<strong>Smarter AI Support</strong><br />
<br />
Integrated with Google Gemini, this 128GB smartphone simplifies everyday tasks with AI-driven help for writing, planning, and organising. Therefore, productivity becomes more intuitive and seamless.<br />
<br />
<br />
<strong>Adaptive Sensors</strong><br />
<br />
With built-in Proximity Sensor, Ambient Light Sensor, and Gyroscope, this 7100mAh smartphone intelligently responds to your surroundings. As a result, display brightness and system responses adjust automatically for a better user experience.<br />
<br />
<br />
<strong>Reliable Connectivity</strong><br />
<br />
Supporting 5G-Advanced via Reliance Jio, this OnePlus smartphone delivers enhanced internet speeds and consistent signal strength. Hence, everything from online gaming to HD streaming runs without lag or dropouts.</p>', 'oneplus-nord-ce5-5g', true, '2026-03-14 10:35:51.113+05:30', '59f7b940-d981-4af0-8391-5b2853be991a', 'bff79d7e-86d9-4733-9ff1-554153fbdfa9');
INSERT INTO public.products_product (uid, created_at, updated_at, title, description, slug, is_active, "timestamp", brand_id, primary_category_id) VALUES ('8dcbf41b-3f39-476c-ab36-1464378373b6', '2026-03-15 01:32:20.244+05:30', '2026-03-15 01:46:57.624+05:30', 'Google Pixel Watch 4 Wi-Fi+Bluetooth Wear OS 6.0 Smartwatch', '<p><strong>Bright Actua Display</strong><br />
<br />
Featuring a bright and large domed Actua 360&deg; display, this Google Pixel 4 45mm Bluetooth Smartwatch offers crystal-clear visibility in any lighting condition. With up to 3000nits of brightness, you can easily read messages, maps, and fitness stats even under direct sunlight. So, whether you&rsquo;re running outdoors or checking notifications on the go, visuals stay sharp and vibrant.<br />
<br />
<br />
<strong>Extended Battery Life</strong><br />
<br />
Delivering up to 40 hours of battery life, this Bluetooth smartwatch supports all-day tracking and overnight monitoring on a single charge. So, whether you&rsquo;re managing notifications, tracking workouts, or using GPS, the efficient battery keeps up with your schedule effortlessly.<br />
<br />
<br />
<strong>Gemini AI Assistant</strong><br />
<br />
Supported by Google&rsquo;s Gemini AI assistant, this Google smartwatch offers intelligent help through voice commands. So, whether you&rsquo;re setting reminders, checking the weather, or planning your day, you can manage tasks quickly and hands-free.<br />
<br />
<br />
<strong>Comprehensive Health Tracking</strong><br />
<br />
Integrated with advanced sensors, this watch monitors heart rate, blood oxygen, sleep quality, and workout intensity with remarkable precision. Thus, you can understand your daily health patterns and make informed lifestyle choices.<br />
<br />
<br />
<strong>Personalised Fitness Insights</strong><br />
<br />
Powered by Fitbit&rsquo;s health platform, this smartwatch delivers customised fitness goals and actionable insights. From step tracking to guided breathing and sleep analysis, it helps you stay motivated and mindful throughout your fitness journey.<br />
<br />
<br />
<strong>Seamless Android Connectivity</strong><br />
<br />
Optimised for Pixel and Android smartphones, this smartwatch ensures smooth app syncing, call notifications, and media control. Hence, you can reply to messages, control playlists, or get directions right from your wrist.<br />
<br />
<br />
<strong>Durable Build</strong><br />
<br />
Built with edge-to-edge Corning Gorilla Glass and aerospace-grade aluminium, this smartwatch provides robust protection against daily wear and tear. Moreover, its IP68 and 5ATM water resistance make it ready for splashes, dust, and depths up to 50m. Therefore, you can wear it confidently during workouts, swims, or busy travel days without worry.<br />
<br />
<br />
<strong>Sleek Domed Design</strong><br />
<br />
Crafted with a distinctive domed profile, this Google smartwatch blends style with functionality. Furthermore, the smooth curvature ensures a premium look while offering a comfortable fit for all-day wear. Moreover, its minimalist aesthetic complements both sporty and formal outfits, making it suitable for every occasion.</p>', 'google-pixel-watch-4-wi-fibluetooth-wear-os-60-smartwatch', true, '2026-03-15 01:32:20.244+05:30', '740aa094-16b4-4e36-b684-654bc8ed30cf', '60985dcf-4a4b-4c49-96a4-277687589f3f');
INSERT INTO public.products_product (uid, created_at, updated_at, title, description, slug, is_active, "timestamp", brand_id, primary_category_id) VALUES ('25bdcdbb-5736-4d74-a80d-485273e67ae8', '2026-03-14 10:29:03.095+05:30', '2026-03-15 01:50:40.984+05:30', 'ASUS Vivobook Go 14 E1404FA-EB901WS AMD Ryzen 3 7320U Laptop', '<p><strong>Power-Optimised Processor</strong><br />
<br />
Powered by the AMD Ryzen 3 7320U processor, this ASUS EB901WS 7KR3 14-inch Windows laptop delivers smooth responsiveness, helping you browse, edit documents, and multitask with ease during work or online classes.<br />
<br />
<br />
<strong>Windows Operating System</strong><br />
<br />
Enhanced with Windows 11 Home, this 14-inch lapop offers an intuitive and secure interface, enabling you to access apps, manage tasks, and stay organised throughout your daily workflow.<br />
<br />
<br />
<strong>High-Efficiency RAM</strong><br />
<br />
Configured with 8GB LPDDR5 memory, this Windows laptop improves application loading and switching, allowing you to work on spreadsheets, attend video calls, and stream videos without slowdowns.<br />
<br />
<br />
<strong>Fast Solid-State Storage</strong><br />
<br />
Equipped with a 512GB PCIe 3.0 SSD, this laptop shortens boot times and speeds up file transfers, ensuring your projects, images, and media libraries remain easy to access whenever needed.<br />
<br />
<br />
<strong>Everyday-Ready Battery</strong><br />
<br />
Designed with a long-lasting battery architecture, this Windows laptop supports extended usage for browsing, streaming, and note-taking, meaning you can stay mobile without frequent charging breaks.<br />
<br />
<br />
<strong>Vibrant Full HD Display</strong><br />
<br />
Built with a 14-inch FHD anti-glare screen, this laptop reduces reflections and eye strain, giving you clearer visuals during long hours of research, entertainment, or assignments.<br />
<br />
<br />
<strong>Enhanced Camera and Calling</strong><br />
<br />
Integrated with a clear front camera this laptop supports video conferences and online classes, helping you appear sharp and professional during virtual interactions.<br />
<br />
<br />
<strong>Useful Everyday Features</strong><br />
<br />
Fitted with an ergonomic keyboard which ensures comfortable typing. Added with a fingerprint sensor, it improves security and convenience during logins at home, work, or college.<br />
<br />
<br />
<strong>Reliable Durability</strong><br />
<br />
This laptop withstands routine handling in bags, classrooms, and offices, ensuring dependable performance across daily commutes.<br />
<br />
<br />
<strong>Modern and Minimal Design</strong><br />
<br />
Made in a sleek and lightweight profile, this ASUS laptop offers comfortable portability, helping you carry it through meetings, lectures, and travel without bulk.</p>', 'asus-vivobook-go-14-e1404fa-eb901ws-amd-ryzen-3-7320u-laptop', true, '2026-03-14 10:29:03.095+05:30', '0bd23f64-c652-47f6-82e2-981b0fca0bbd', 'b20472bb-6665-4a58-8ed9-355cf205addb');
INSERT INTO public.products_product (uid, created_at, updated_at, title, description, slug, is_active, "timestamp", brand_id, primary_category_id) VALUES ('61b69d51-08e2-4f85-8117-e6d10b23f1a9', '2026-03-14 10:27:54.986+05:30', '2026-03-15 01:54:51.378+05:30', 'DELL 15 Intel Core i5 13th Gen Thin & Light Laptop', '<p><strong>Powerful Intel Core i5 Processor</strong><br />
<br />
Equipped with the 13th Generation Intel Core i5-1334U processor with 10 cores and speeds of up to 4.60 GHz, this DELL 15 DC15250 15.6-inch Windows Laptop delivers fast and responsive performance for multitasking, productivity, and everyday computing. So, whether you are working on documents, streaming content, or browsing multiple tabs, you can expect consistent and smooth efficiency.<br />
<br />
<br />
<strong>Optimised Operating System</strong><br />
<br />
Running on Windows 11 Home, Single Language, this laptop offers a secure, modern, and intuitive interface. With built-in tools and features designed to enhance productivity, streamline navigation, and provide better control, you can enjoy an upgraded and user-friendly computing experience.<br />
<br />
<br />
<strong>Ample High-Speed Memory</strong><br />
<br />
With 16GB DDR4 memory clocked at 2666 MT/s, this Windows laptop ensures seamless multitasking and responsive performance. Thus, switching between multiple applications, handling large files, or running demanding tasks feels faster, smoother, and more reliable.<br />
<br />
<br />
<strong>Fast and Reliable Storage</strong><br />
<br />
Featuring a 512GB M.2 PCIe NVMe Solid State Drive, this 15.6-inch laptop delivers rapid boot times, swift data transfers, and ample space for essential files, applications, and media. Therefore, your daily computing tasks become more efficient, while offering the convenience of quick access to stored content.<br />
<br />
<br />
<strong>Immersive Display Experience</strong><br />
<br />
Sporting a 15.6-inch FHD display with IPS technology, this Windows laptop delivers vibrant colours, crisp details, and wide viewing angles. With a 120Hz refresh rate, anti-glare coating, and brightness up to 250 nits, it ensures comfortable and clear visuals, whether you are working indoors or in brighter settings.<br />
<br />
<br />
<strong>Integrated Intel Graphics</strong><br />
<br />
Incorporating Intel UHD Graphics, this DELL laptop ensures sharp visuals and smooth playback. Hence, it is ideal for streaming, presentations, online meetings, and light creative tasks, all while ensuring energy efficiency for extended usage.<br />
<br />
<br />
<strong>Stylish and Functional Design</strong><br />
<br />
Finished in Platinum Silver with a durable plastic body, this Windows laptop offers a professional yet sleek appearance. Lightweight, modern, and portable, it suits both work and study needs, making it an excellent companion for on-the-go productivity.</p>', 'dell-15-intel-core-i5-13th-gen-thin-light-laptop', true, '2026-03-14 10:27:54.986+05:30', '1797ec29-6856-4c65-bfca-a2680fdf1907', '332aa7fe-4148-498a-b102-4aed94771e47');
INSERT INTO public.products_product (uid, created_at, updated_at, title, description, slug, is_active, "timestamp", brand_id, primary_category_id) VALUES ('aaa4f030-8739-4929-8065-864222f043a2', '2026-03-14 10:32:38.677+05:30', '2026-03-15 02:00:37.145+05:30', 'SAMSUNG Galaxy S26 Ultra 5G', '<p><strong>Fast Octa-Core Processor</strong><br />
<br />
Driven by an Octa-Core processor with clock speeds reaching up to 4.74 GHz, this SAMSUNG Galaxy S26 Ultra 6.88-inch Android Smartphone delivers fast and consistent performance. Hence, demanding apps, high-frame-rate gaming, and multitasking run smoothly throughout extended use.<br />
<br />
<br />
<strong>Responsive 12GB Memory</strong><br />
<br />
Equipped with 12GB RAM, this 6.88-inch smartphone handles multiple active apps and background processes efficiently. Therefore, switching between work, entertainment, and communication remains fluid and uninterrupted.<br />
<br />
<br />
<strong>Ample 512GB Capacity</strong><br />
<br />
Featuring 512GB internal storage, this Android smartphone provides substantial space for media, applications, and large-format files. Moreover, high-resolution photos, 8K videos, and essential documents can be stored conveniently, allowing you to keep important content readily accessible without frequent cleanup.<br />
<br />
<br />
<strong>Long-Lasting 5000mAh Battery</strong><br />
<br />
Incorporating a 5000mAh battery, this smartphone supports prolonged usage across communication, streaming, and creative tasks. Thus, you can stay productive and entertained for extended periods with dependable battery endurance that supports daily activities efficiently.<br />
<br />
<br />
<strong>Immersive Quad HD+ Display</strong><br />
<br />
Designed with a 6.88-inch display featuring Quad HD+ resolution and a 120Hz refresh rate, this Android smartphone delivers crisp detail and fluid motion clarity. Hence, visuals appear sharp and smooth during browsing, gaming, and video playback, providing a visually engaging and comfortable viewing experience.<br />
<br />
<br />
<strong>Pro-Grade Quad Camera</strong><br />
<br />
Built with a 200MP, 50MP, 50MP, and 10MP rear camera system along with a 12MP front camera, this smartphone enables precise and versatile photography. Therefore, detailed landscapes, zoom shots, portraits, and selfies can be captured clearly, supporting creative photography across various scenarios.<br />
<br />
<br />
<strong>Ultra-Clear 8K Recording</strong><br />
<br />
Supporting UHD 8K video recording at 30fps, this Android smartphone captures scenes with remarkable detail and clarity. Moreover, recorded footage retains sharpness and depth, allowing you to preserve moments with cinematic visual quality.<br />
<br />
<br />
<strong>Next-Gen Bluetooth v6.0</strong><br />
<br />
Integrated with Bluetooth v6.0, this smartphone enables fast and stable wireless connectivity with compatible accessories. Hence, audio devices, wearables, and wireless peripherals connect reliably, supporting seamless everyday usage.<br />
<br />
<br />
<strong>Flexible Dual-SIM Access</strong><br />
<br />
Featuring Dual-SIM compatibility with Nano-SIM and eSIM support, this SAMSUNG smartphone enables efficient management of multiple mobile connections. Thus, you can handle personal and professional communication conveniently using a single device.</p>', 'samsung-galaxy-s26-ultra-5g', true, '2026-03-14 10:32:38.677+05:30', '8fdc6864-4be1-485d-be51-89dd22de2bc9', 'bff79d7e-86d9-4733-9ff1-554153fbdfa9');
INSERT INTO public.products_product (uid, created_at, updated_at, title, description, slug, is_active, "timestamp", brand_id, primary_category_id) VALUES ('e133533e-6f3b-409e-8961-92a266a007c8', '2026-03-14 10:25:32.076+05:30', '2026-03-15 01:52:09.349+05:30', 'DELL DC15255 AMD Ryzen 5 Thin & Light Laptop', '<p><strong>Powerful AMD Ryzen 5 Processor</strong><br />
<br />
Powered by the AMD Ryzen 5 7530U processor, this DELL 15 DC15255 15.6-inch Windows Laptop offers fast and responsive performance for a variety of computing needs. With multiple cores and efficient processing, it handles productivity applications, multitasking, and light content creation with ease. Hence, you can work on documents, stream media, and browse the web without slowdowns.<br />
<br />
<br />
<strong>Ample 16GB Memory</strong><br />
<br />
Equipped with 16GB of RAM, this Windows laptop ensures seamless performance even when multiple applications or browser tabs are open. As a result, switching between tasks becomes faster, and the overall computing experience remains fluid and efficient.<br />
<br />
<br />
<strong>Fast and Spacious 512GB Storage</strong><br />
<br />
By integrating a 512GB SSD, this laptop offers quick boot-up times, fast file transfers, and sufficient storage for essential files, media, and software. Therefore, you can enjoy faster load times for applications and greater efficiency when managing data.<br />
<br />
<br />
<strong>Vivid Full HD Display</strong><br />
<br />
With a 15.6-inch Full HD display, this Windows laptop delivers sharp visuals and vibrant colours for both work and entertainment. The 60Hz refresh rate ensures smooth motion, making it suitable for everyday tasks, video playback, and light creative work. Therefore, whether you&rsquo;re browsing, streaming, or working on presentations, the viewing experience remains clear and engaging.<br />
<br />
<br />
<strong>Convenient Keyboard and Touchpad</strong><br />
<br />
With a standard full-size keyboard, typing on this laptop feels comfortable and precise during extended use. The well-spaced keys and responsive touchpad contribute to a more efficient workflow, whether working on documents, spreadsheets, or emails.<br />
<br />
<br />
<strong>Reliable Everyday Connectivity</strong><br />
<br />
Integrated with essential connectivity options, this Windows laptop supports smooth pairing with accessories, displays, and external storage devices. Therefore, it accommodates a variety of work and entertainment setups without the need for additional adapters.<br />
<br />
<br />
<strong>Refined and Durable Design</strong><br />
<br />
Finished in an elegant colour, this DELL laptop combines a professional appearance with practical durability. The streamlined build is easy to carry, making it suitable for both office use and on-the-go productivity. Hence, it blends style with everyday usability.</p>', 'dell-dc15255-amd-ryzen-5-thin-light-laptop', false, '2026-03-14 10:25:32.077+05:30', '1797ec29-6856-4c65-bfca-a2680fdf1907', '332aa7fe-4148-498a-b102-4aed94771e47');
INSERT INTO public.products_product (uid, created_at, updated_at, title, description, slug, is_active, "timestamp", brand_id, primary_category_id) VALUES ('005825f1-df34-4188-88d1-773e1d0e54c7', '2026-07-24 16:12:04.259353+05:30', '2026-07-24 16:12:04.259366+05:30', 'SONY PlayStation 5 1TB SSD Digital Edition Slim Gaming Console', '<p><strong>Optimised Gaming Performance</strong><br/>
<br/>
Powered by a custom CPU and GPU along with a high-speed SSD, the SONY PS5 Slim Digital Gaming Console delivers fast load times and ultra-responsive gameplay. Additionally, the integrated I/O architecture enables smooth transitions, reduced latency, and stunning in-game performance across both new titles and legacy games.<br/>
<br/>
<br/>
<strong>Generous Storage Capacity</strong><br/>
<br/>
Fitted with 1TB of built-in SSD storage, this digital console provides ample space for downloading and storing your favourite titles, expansions, and save files. Furthermore, the high-speed storage ensures quick access to games, so you can jump into action without delay.<br/>
<br/>
<br/>
<strong>Next-Gen Audio and Feedback</strong><br/>
<br/>
Thanks to its intuitive controller, this SONY PS5 Slim console brings advanced haptic feedback and adaptive triggers for tactile gameplay. Plus, with 3D Audio support, you can experience sound with spatial depth, making every explosion, footstep, or whisper feel immersive and directional.<br/>
<br/>
<br/>
<strong>All-Digital Convenience</strong><br/>
<br/>
As a digital edition, this PS5 gaming console lets you access your entire library from the PlayStation Store, eliminating the need for physical discs. Moreover, you can manage downloads and updates seamlessly for a clutter-free, streamlined gaming experience.<br/>
<br/>
<br/>
<strong>Backwards Compatibility</strong><br/>
<br/>
In addition to PS5 games, this SONY gaming console supports a wide range of digital PS4 titles. So, you can revisit beloved classics or continue unfinished adventures with upgraded graphics and performance on the new hardware.<br/>
<br/>
<br/>
<strong>Slim and Sleek Design</strong><br/>
<br/>
Sporting a refined, compact profile, this PS5 gaming console brings all the power of the original in a more space-saving form. So, whether displayed vertically or horizontally, its minimalist aesthetic fits seamlessly into any setup.</p>', 'sony-playstation-5-1tb-ssd-digital-edition-slim-gaming-console', true, '2026-07-24 16:12:04.259392+05:30', 'c7c20495-2980-4eb3-85af-2e2bdd0b99f0', '3ffd4ef3-8402-489a-a91a-bf662d5af5b7');
INSERT INTO public.products_product (uid, created_at, updated_at, title, description, slug, is_active, "timestamp", brand_id, primary_category_id) VALUES ('8546b72f-975f-4d5e-a0e3-51b9ac43c955', '2026-07-24 16:22:44.220267+05:30', '2026-07-24 16:22:44.220278+05:30', 'SONY DualSense Wireless Controller for Playstation 5', '<p><strong>Revolutionary Design for an Enhanced Gaming Experience</strong></p>
<p><br/>
Experience gaming in a whole new light with the SONY DualSense Wireless Controller''s innovative design and user-friendly layout. With improved sticks and built-in motion sensors, enjoy precise control, while the integrated speaker adds depth to your gameplay. Prepare to immerse yourself fully in your gaming universe with unmatched comfort and control.</p>
<p> </p>
<p> </p>
<p><strong>Effortless Cross-Platform Connectivity</strong></p>
<p><br/>
Seamlessly connect across various platforms, including Windows PC, Mac, Android, and iOS devices. Whether through USB Type-C or Bluetooth, elevate your gaming with advanced features like haptic feedback and adaptive triggers. Stream games effortlessly from your PS5 or PS4 console to other devices using the PS Remote Play App, and discover the versatility of the DualSense controller.</p>
<p> </p>
<p> </p>
<p><strong>Customizable Options for Personalized Gaming</strong></p>
<p><br/>
Take your gaming to the next level with customizable features such as remappable buttons, adjustable triggers and sticks, and interchangeable stick caps. Tailor your gaming experience to your preferences while staying connected with options like a built-in microphone and headset jack. With the dedicated mute button, staying in touch with friends has never been easier.</p>
<p> </p>
<p> </p>
<p><strong>Immersive Feedback for Total Gaming Immersion</strong></p>
<p><br/>
Step into a fully immersive gaming experience with the SONY DualSense Wireless Controller for PlayStation 5, crafted to bring your gaming world to life like never before. Experience unparalleled sensations with haptic feedback technology, where dual actuators provide realistic feedback. From expansive landscapes to weapon recoil, every action resonates vividly in your hands.</p>
<p> </p>
<p> </p>
<p><strong>Dynamic Adaptive Triggers for Enhanced Sensory Experience</strong></p>
<p><br/>
Dive deep into your gaming adventure with adaptive triggers that offer varying levels of force and tension. Whether it''s pulling back a bowstring or applying brakes, the heightened sensory experience amplifies your on-screen actions. Elevate your gaming experience with every press and pull.</p>
<p> </p>
<p> </p>
<p><strong>Uninterrupted Gaming with Convenient Charging</strong></p>
<p><br/>
Say goodbye to frequent battery changes with the USB Type-C charger, ensuring uninterrupted gaming sessions. The DualSense charging station''s click-in mechanism simplifies recharging up to two wireless controllers, ensuring you''re always prepared for action. Embrace uninterrupted gaming convenience with the SONY DualSense Wireless Controller.</p>', 'sony-dualsense-wireless-controller-for-playstation-5', true, '2026-07-24 16:22:44.220304+05:30', 'c7c20495-2980-4eb3-85af-2e2bdd0b99f0', '0381f968-6ad1-433c-b677-cd334a04af22');
INSERT INTO public.products_product (uid, created_at, updated_at, title, description, slug, is_active, "timestamp", brand_id, primary_category_id) VALUES ('bbb37a80-9030-41fc-af7a-20a189eaa54e', '2026-07-24 16:28:41.460147+05:30', '2026-07-24 16:28:41.460164+05:30', 'SONY DualSense Wireless Gaming Controller for PlayStation 5', '<p><strong>Immersive Action Feedback</strong><br/>
<br/>
Experiencing every moment, the SONY DualSense PS5 Wireless Controller delivers haptic feedback that replicates in-game actions and environments for lifelike sensations. Plus, adaptive triggers add depth, providing varying resistance to enhance realism with every pull and press.<br/>
<br/>
<br/>
<strong>Seamless Team Communication</strong><br/>
<br/>
Staying in touch is simple with the built-in microphone of this controller for clear voice chats and a 3.5mm audio jack for headset connectivity. Additionally, the dedicated mute button offers instant control over voice capture during gameplay.<br/>
<br/>
<br/>
<strong>Comfortable Precision Control</strong><br/>
<br/>
Mastering long sessions is effortless with the refined design, iconic button layout, and enhanced sticks, ensuring a secure grip and precise handling of this PS5 controller. Moreover, the integrated motion sensor further enriches gameplay by enabling intuitive movements in supported titles.<br/>
<br/>
<br/>
<strong>Immersive Audio Precision</strong><br/>
<br/>
Hearing every detail, the built-in speaker of this wireless controller heightens the experience with crisp sound effects in select games. Thus, from subtle environmental noises to dramatic in-game events, the audio pulls you deep into the action.<br/>
<br/>
<br/>
<strong>Versatile Device Connectivity</strong><br/>
<br/>
Expanding gaming horizons, the USB Type-C and Bluetooth technology of this controller ensures smooth compatibility across Windows PCs, Mac computers, Android, and iOS devices. Thus, it delivers a consistent experience across platforms.<br/>
<br/>
<br/>
<strong>Elevated PC Gaming</strong><br/>
<br/>
Unlocking new dimensions of play, this SONY controller brings console-level immersion to PC gaming with advanced haptics and adaptive triggers. Hence, this enriches each moment with precision and depth.</p>', 'sony-dualsense-wireless-gaming-controller-for-playstation-5', true, '2026-07-24 16:28:41.460194+05:30', 'c7c20495-2980-4eb3-85af-2e2bdd0b99f0', '0381f968-6ad1-433c-b677-cd334a04af22');
INSERT INTO public.products_product (uid, created_at, updated_at, title, description, slug, is_active, "timestamp", brand_id, primary_category_id) VALUES ('5ed3cbb5-a104-49d2-b3ca-d70b7d16c2e0', '2026-07-24 16:59:05.717631+05:30', '2026-07-24 16:59:05.717646+05:30', 'SONY Portal Remote for Playstation 5', '<p><strong>High-Performance Gaming</strong></p>
<p> </p>
<p>The PS5 Portal Remote Player offers an immersive gaming experience, delivering smooth gameplay at up to 60 frames per second. Its 1080p resolution ensures sharp and detailed visuals, allowing players to enjoy crisp graphics and fluid motion. Whether engaging in fast-paced action or exploring expansive open-world environments, this provides impressive performance and image clarity. Designed for remote play, it maintains the quality of your PlayStation 5 gaming sessions on the go, ensuring that you nevermiss a moment of your favourite games with optimal responsiveness and visual fidelity.<br/>
 </p>
<p> </p>
<p><strong>Streaming Games Anytime, Anywhere</strong></p>
<p> </p>
<p>This Remote Player allows you to stream compatible games from your PS5 console to your device. To use this feature, a broadband Wi-Fi connection with a minimum speed of 5Mbps is required. For an optimal gaming experience, a high-speed connection of at least 15Mbps is recommended. Enjoy your favourite games seamlessly with a stable and fast internet connection. This device allows you to access your PS5 games over your home Wi-Fi, so you can enjoy gaming anytime without needing a TV. With the PlayStation Portal Remote Player, you can<br/>
dive into your entire game collection, including your favourite PS5 and PS4 titles, right from the comfort of anywhere in your home.<br/>
 </p>
<p> </p>
<p><strong>Stunning Visuals with LCD Screen</strong></p>
<p> </p>
<p>Immerse yourself in vibrant gameplay with the striking 8-inch LCD screen. Every detail of your favourite games comes to life on the bright, gorgeously lit, full HD display. Experience exceptional clarity and vivid colours that make every scene pop, ensuring you dont miss a single moment of the action. This beautiful screen heightens your gaming experience, bringing every intricate detail to the forefront with brilliant precision. Whether you''re battling foes or exploring new worlds, this display will captivate your senses with its breathtaking visuals.<br/>
 </p>
<p> </p>
<p><strong>Connectivity and Compatibility Requirements</strong></p>
<p> </p>
<p>To use this device with your PS5 console, ensure that the PS5 is connected to a broadband internet connection and powered on fully or in Rest Mode. Additionally, the PS5 must be paired with your portal remote player. Please note that games requiring a VR headset (PlayStation VR or PlayStation VR2) or additional peripherals beyond a DUALSHOCK 4, DualSense, or DualSense<br/>
Edge wireless controller are not compatible. Also, games that need streaming on PS5 via a PS Plus Premium membership cannot be played through this setup.<br/>
 </p>
<p> </p>
<p><strong>Breathtaking Immersion with DualSense Wireless Controller</strong></p>
<p> </p>
<p>Feel the incredible immersion of the DualSense Wireless Controller with its groundbreaking haptic feedback and adaptive triggers. The controller''s advanced technology delivers dynamic sensations, making every action in supported games more engaging and lifelike. Haptic feedback allows you to experience nuanced textures and impacts, while adaptive triggers provide varying<br/>
levels of resistance, enhancing gameplay realism. Dive into a new level of gaming immersion with the DualSense, where every moment feels intensely real and responsive.</p>', 'sony-portal-remote-for-playstation-5', true, '2026-07-24 16:59:05.717678+05:30', 'c7c20495-2980-4eb3-85af-2e2bdd0b99f0', '0381f968-6ad1-433c-b677-cd334a04af22');
INSERT INTO public.products_product (uid, created_at, updated_at, title, description, slug, is_active, "timestamp", brand_id, primary_category_id) VALUES ('78965c8e-ef5a-4b49-bbfc-5ff019e0ce74', '2026-07-24 18:37:29.783076+05:30', '2026-07-24 18:37:29.783088+05:30', 'AMKETTE EvoFox 32GB SSD Gaming Console With Asphalt 8, Badland, Beach Buggy Racing, Bomb Hunters, BombSquad, Brick Breaker Pro, Commute, CrossyRoad', '<p><b>Powerful Hardware</b><br/><br/>Equipped with powerful hardware, the AMKETTE EvoFox 32GB Gaming Console ensures smooth performance and compatibility with TV and external hard disks. The wireless gamepad interface enhances the convenience and flexibility of your gaming setup.<br/><br/><br/><b>Diverse Game Selection</b><br/><br/>With a vast library of games, this gaming console lets you download hundreds of TV-optimised games or explore guides to replay thousands of retro games from your childhood.<br/><br/><br/><b>Versatile Air Mouse</b><br/><br/>This gaming console includes a point-and-click air mouse that allows you to navigate all applications, even those not specifically built for TV. This feature makes it easy to switch between gaming and other activities.<br/><br/><br/><b>Elite Ops Gamepad</b><br/><br/>This 32GB gaming console includes the Evo Fox Elite Ops wireless gamepad which is designed for quality gaming. Additional gamepads can be connected for multiplayer gaming, providing fun with family and friends.<br/><br/><br/><b>Seamless Experience</b><br/><br/>Offering a seamless gaming experience, this AMKETTE gaming console allows you to unbox, plug in the included gamepad, power on the box, and start playing within 10 minutes. Thus, you can enjoy hundreds of preloaded games right out of the box.</p>', 'amkette-evofox-32gb-ssd-gaming-console-with-asphalt-8-badland-beach-buggy-racing-bomb-hunters-bombsquad-brick-breaker-pro-commute-crossyroad', true, '2026-07-24 18:37:29.783129+05:30', '21ef16ef-d295-4af3-8d56-b5a111fb58e5', '3ffd4ef3-8402-489a-a91a-bf662d5af5b7');


--
-- Data for Name: products_product_categories; Type: TABLE DATA; Schema: public; Owner: ecommerce_admin
--

INSERT INTO public.products_product_categories (id, product_id, category_id) VALUES (26, '21aafb22-5027-4c30-ac95-9c8abfb54379', 'bff79d7e-86d9-4733-9ff1-554153fbdfa9');
INSERT INTO public.products_product_categories (id, product_id, category_id) VALUES (27, '8abfe004-b8fa-4075-87da-ae4f33c52507', 'bff79d7e-86d9-4733-9ff1-554153fbdfa9');
INSERT INTO public.products_product_categories (id, product_id, category_id) VALUES (28, 'aaa4f030-8739-4929-8065-864222f043a2', 'bff79d7e-86d9-4733-9ff1-554153fbdfa9');
INSERT INTO public.products_product_categories (id, product_id, category_id) VALUES (29, '4bce431d-d1a0-4248-95c5-39d2239cafd1', 'bff79d7e-86d9-4733-9ff1-554153fbdfa9');
INSERT INTO public.products_product_categories (id, product_id, category_id) VALUES (30, '01777bcb-cdf2-4159-832d-ab1f777433df', 'bff79d7e-86d9-4733-9ff1-554153fbdfa9');
INSERT INTO public.products_product_categories (id, product_id, category_id) VALUES (31, 'e133533e-6f3b-409e-8961-92a266a007c8', '332aa7fe-4148-498a-b102-4aed94771e47');
INSERT INTO public.products_product_categories (id, product_id, category_id) VALUES (32, '73d9bce0-7967-4871-b01e-03741a8fce8c', 'fb84a765-e0f1-46b5-aa40-128b8768d90f');
INSERT INTO public.products_product_categories (id, product_id, category_id) VALUES (33, '61b69d51-08e2-4f85-8117-e6d10b23f1a9', '332aa7fe-4148-498a-b102-4aed94771e47');
INSERT INTO public.products_product_categories (id, product_id, category_id) VALUES (34, '25bdcdbb-5736-4d74-a80d-485273e67ae8', 'b20472bb-6665-4a58-8ed9-355cf205addb');
INSERT INTO public.products_product_categories (id, product_id, category_id) VALUES (35, '11a76519-6fdd-4166-b079-64f3bfd0eded', '95b3770f-ee83-4262-a620-d5e2601bb4cc');
INSERT INTO public.products_product_categories (id, product_id, category_id) VALUES (36, '8dcbf41b-3f39-476c-ab36-1464378373b6', '60985dcf-4a4b-4c49-96a4-277687589f3f');
INSERT INTO public.products_product_categories (id, product_id, category_id) VALUES (65, '005825f1-df34-4188-88d1-773e1d0e54c7', '3ffd4ef3-8402-489a-a91a-bf662d5af5b7');
INSERT INTO public.products_product_categories (id, product_id, category_id) VALUES (66, '8546b72f-975f-4d5e-a0e3-51b9ac43c955', '0381f968-6ad1-433c-b677-cd334a04af22');
INSERT INTO public.products_product_categories (id, product_id, category_id) VALUES (67, 'bbb37a80-9030-41fc-af7a-20a189eaa54e', '0381f968-6ad1-433c-b677-cd334a04af22');
INSERT INTO public.products_product_categories (id, product_id, category_id) VALUES (68, '5ed3cbb5-a104-49d2-b3ca-d70b7d16c2e0', '0381f968-6ad1-433c-b677-cd334a04af22');
INSERT INTO public.products_product_categories (id, product_id, category_id) VALUES (69, '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74', '3ffd4ef3-8402-489a-a91a-bf662d5af5b7');


--
-- Data for Name: products_productattribute; Type: TABLE DATA; Schema: public; Owner: ecommerce_admin
--

INSERT INTO public.products_productattribute (uid, created_at, updated_at, name) VALUES ('be3e49bc-cd2b-42d0-97ce-24be9193d457', '2026-03-13 02:36:36.912319+05:30', '2026-03-13 02:36:36.912327+05:30', 'RAM');
INSERT INTO public.products_productattribute (uid, created_at, updated_at, name) VALUES ('1bfd21a2-bcde-4f75-8ff1-2a0aa722157b', '2026-03-13 02:36:36.914184+05:30', '2026-03-13 02:36:36.91419+05:30', 'INTERNAL STORAGE');
INSERT INTO public.products_productattribute (uid, created_at, updated_at, name) VALUES ('9d9a3d78-5eb4-4dee-bd5f-dfaac34b858c', '2026-03-14 10:09:44.732571+05:30', '2026-03-14 10:09:44.732592+05:30', 'SSD CAPACITY');
INSERT INTO public.products_productattribute (uid, created_at, updated_at, name) VALUES ('6ab34df0-3901-4432-a0ad-853961181c1c', '2026-03-14 10:09:44.740862+05:30', '2026-03-14 10:09:44.740884+05:30', 'DISPLAY SIZE (IN INCHES)');
INSERT INTO public.products_productattribute (uid, created_at, updated_at, name) VALUES ('602c9b55-73a0-47e3-be09-515034dc02f7', '2026-03-14 10:09:44.750765+05:30', '2026-03-14 10:09:44.750786+05:30', 'GPU MODEL');
INSERT INTO public.products_productattribute (uid, created_at, updated_at, name) VALUES ('84863d50-af2d-4b0d-b1c1-862f07ef9138', '2026-03-15 01:32:32.250709+05:30', '2026-03-15 01:32:32.250727+05:30', 'SIZE');
INSERT INTO public.products_productattribute (uid, created_at, updated_at, name) VALUES ('352d9fcb-a29e-4904-be6c-1a77f6629427', '2026-03-15 01:32:32.253669+05:30', '2026-03-15 01:32:32.253676+05:30', 'CONNECTIVITY TYPE');
INSERT INTO public.products_productattribute (uid, created_at, updated_at, name) VALUES ('97be2a10-d909-4bc6-bbc3-828760cc83f1', '2026-03-15 01:32:32.244232+05:30', '2026-04-17 13:10:05.034248+05:30', 'COLOR');
INSERT INTO public.products_productattribute (uid, created_at, updated_at, name) VALUES ('a8e59ad3-2a99-4585-b6c0-4c54ca37bf70', '2026-03-13 02:36:36.903104+05:30', '2026-04-17 13:10:57.539926+05:30', 'BRAND COLOR');
INSERT INTO public.products_productattribute (uid, created_at, updated_at, name) VALUES ('82122b47-c0d1-4a98-bdc8-9edbb0242a9d', '2026-07-24 16:12:15.362887+05:30', '2026-07-24 16:12:15.362897+05:30', 'HDD CAPACITY');


--
-- Data for Name: products_producthighlight; Type: TABLE DATA; Schema: public; Owner: ecommerce_admin
--

INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (24, 'Ultra-sharp, lifelike gaming visuals', 0, '005825f1-df34-4188-88d1-773e1d0e54c7', 'display', '4K UHD Game Resolution');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (25, 'Immersive, spatial sound experience', 1, '005825f1-df34-4188-88d1-773e1d0e54c7', 'generic', '3D Audio Technology');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (26, 'Dive into virtual reality gaming', 2, '005825f1-df34-4188-88d1-773e1d0e54c7', 'generic', 'VR Headset Compatible');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (27, 'Instant access to a vast game library', 3, '005825f1-df34-4188-88d1-773e1d0e54c7', 'generic', 'Digital Game Downloads');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (28, 'Fits neatly into any entertainment setup', 4, '005825f1-df34-4188-88d1-773e1d0e54c7', 'generic', 'Slim, Compact Design');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (47, 'Blazing Fast Performance for All Tasks', 0, '11a76519-6fdd-4166-b079-64f3bfd0eded', 'processor', 'AMD Ryzen 7 Processor');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (48, 'Seamlessly Switch Laptop to Tablet Mode', 1, '11a76519-6fdd-4166-b079-64f3bfd0eded', 'display', '14" Multi-Touch WUXGA Display');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (49, 'Vibrant Visuals & Comfortable Viewing', 2, '11a76519-6fdd-4166-b079-64f3bfd0eded', 'display', 'IPS, 300 nits, TUV Low Blue Light');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (50, 'Modern Productivity & Security', 3, '11a76519-6fdd-4166-b079-64f3bfd0eded', 'generic', 'Windows 11 Home OS');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (51, 'Easy to Carry for On-the-Go Use', 4, '11a76519-6fdd-4166-b079-64f3bfd0eded', 'generic', 'Lightweight 1.55 Kg Design');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (52, 'Blazing Fast Performance, Smart AI', 0, '21aafb22-5027-4c30-ac95-9c8abfb54379', 'processor', 'Google Tensor G5, Octa Core');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (53, 'Smooth Scrolling, Vivid Colors & Clarity', 1, '21aafb22-5027-4c30-ac95-9c8abfb54379', 'display', '120 Hz LTPO OLED Display');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (54, 'Enhanced Protection for Your Data', 2, '21aafb22-5027-4c30-ac95-9c8abfb54379', 'processor', 'Titan M2 Security Coprocessor');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (55, 'Latest Features & Seamless Updates', 3, '21aafb22-5027-4c30-ac95-9c8abfb54379', 'generic', 'Android 16 Operating System');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (56, 'Comfortable Grip, Robust Build', 4, '21aafb22-5027-4c30-ac95-9c8abfb54379', 'generic', 'Premium Slim Design, 207g');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (57, 'Unrivaled Speed for Apps & Gaming', 0, '4bce431d-d1a0-4248-95c5-39d2239cafd1', 'processor', 'Snapdragon 8 Elite Octa Core');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (58, 'Smooth Multitasking & Vivid Visuals', 1, '4bce431d-d1a0-4248-95c5-39d2239cafd1', 'processor', 'CPU 37% Faster, GPU 30% Improved Graphics');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (59, 'Next-Gen Intelligent Features & Efficiency', 2, '4bce431d-d1a0-4248-95c5-39d2239cafd1', 'processor', 'NPU 40% Faster AI Performance');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (60, 'Personalized & Intuitive User Experience', 3, '4bce431d-d1a0-4248-95c5-39d2239cafd1', 'generic', 'Android 15 with Samsung One UI');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (61, 'Premium Look & Comfortable Hold', 4, '4bce431d-d1a0-4248-95c5-39d2239cafd1', 'generic', 'Sleek 0.82 cm Thin, 218g Design');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (62, 'Easy Connectivity for Accessories', 5, '4bce431d-d1a0-4248-95c5-39d2239cafd1', 'generic', 'USB On-The-Go (OTG) Support');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (63, 'Powerful Performance for Gaming & Multitasking', 0, '73d9bce0-7967-4871-b01e-03741a8fce8c', 'processor', 'Intel Core i5 13th Gen');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (64, 'Smooth, Crisp Visuals for Immersive Gaming', 1, '73d9bce0-7967-4871-b01e-03741a8fce8c', 'display', '15.6" FHD 120Hz Display, 3ms Response');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (65, 'Latest OS for Enhanced Productivity & Gaming', 2, '73d9bce0-7967-4871-b01e-03741a8fce8c', 'generic', 'Windows 11 Home');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (66, 'Customizable Lighting, Enhanced Gaming Experience', 3, '73d9bce0-7967-4871-b01e-03741a8fce8c', 'generic', 'RGB Backlit Keyboard');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (67, '45% Faster CPU & 68% Faster AI Performance', 0, '8abfe004-b8fa-4075-87da-ae4f33c52507', 'processor', 'Snapdragon 8 Elite, Octa Core');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (68, '48% Improved Graphics for Gaming', 1, '8abfe004-b8fa-4075-87da-ae4f33c52507', 'processor', 'Adreno 830 GPU');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (69, 'Experience Latest Features & Seamless Interaction', 2, '8abfe004-b8fa-4075-87da-ae4f33c52507', 'generic', 'Android 15 OS with One UI');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (70, 'Sleek & Ergonomic Design', 3, '8abfe004-b8fa-4075-87da-ae4f33c52507', 'generic', '7.2mm Ultra-Slim Profile');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (71, 'Comfortable Handling for Extended Use', 4, '8abfe004-b8fa-4075-87da-ae4f33c52507', 'generic', 'Lightweight 162g Build');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (72, 'Effortlessly Connect External Devices', 5, '8abfe004-b8fa-4075-87da-ae4f33c52507', 'generic', 'OTG Support Enabled');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (73, 'Blazing Fast Multitasking & Apps', 0, '01777bcb-cdf2-4159-832d-ab1f777433df', 'processor', 'Dimensity 8350 Apex Octa Core');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (74, 'Seamless Gaming & Heavy Usage', 1, '01777bcb-cdf2-4159-832d-ab1f777433df', 'processor', '79% Faster Performance');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (75, 'Clean UI, Enhanced Security & Features', 2, '01777bcb-cdf2-4159-832d-ab1f777433df', 'generic', 'Android 15 with OxygenOS 15.0');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (76, 'Ergonomic & Lightweight for Daily Use', 3, '01777bcb-cdf2-4159-832d-ab1f777433df', 'generic', 'Sleek 8.1mm Thin, 199g Weight');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (77, 'See essential info at a glance', 0, '8dcbf41b-3f39-476c-ab36-1464378373b6', 'display', 'Always-On Display');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (78, 'Comprehensive health & wellness tracking', 1, '8dcbf41b-3f39-476c-ab36-1464378373b6', 'generic', 'ECG, SpO2, Heart Rate Monitor');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (79, 'Powerful workout & activity tracking', 2, '8dcbf41b-3f39-476c-ab36-1464378373b6', 'generic', '50+ Exercises Tracking');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (80, 'Accurate routes for all adventures', 3, '8dcbf41b-3f39-476c-ab36-1464378373b6', 'generic', 'Multi-System GPS Tracking');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (81, 'Smart assistance & app ecosystem', 4, '8dcbf41b-3f39-476c-ab36-1464378373b6', 'generic', 'Wear OS 6.0, Gemini Assistant');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (82, 'Smooth performance for daily tasks & study', 0, '25bdcdbb-5736-4d74-a80d-485273e67ae8', 'processor', 'AMD Ryzen 3 7320U Processor');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (83, 'Clear visuals, easy on eyes for long sessions', 1, '25bdcdbb-5736-4d74-a80d-485273e67ae8', 'display', '14" FHD IPS Anti-Glare Display');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (84, 'Effortless portability for on-the-go', 2, '25bdcdbb-5736-4d74-a80d-485273e67ae8', 'generic', 'Ultra-light 1.21 Kg design');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (85, 'Modern interface & enhanced productivity', 3, '25bdcdbb-5736-4d74-a80d-485273e67ae8', 'generic', 'Windows 11 Home OS');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (86, 'Seamlessly handles school, work & entertainment', 4, '25bdcdbb-5736-4d74-a80d-485273e67ae8', 'generic', 'Built for Everyday Use');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (87, 'Smooth Gaming & Multitasking', 0, '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74', 'processor', 'Cortex A55 Quad Core Processor');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (88, 'Crisp 4K Visuals for Immersive Gaming', 1, '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74', 'processor', 'ARM Mali G31 GPU with 4K Support');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (89, 'Instant Fun, Ready to Play Out of the Box', 2, '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74', 'generic', 'Comes with 8+ Pre-loaded Games');
INSERT INTO public.products_producthighlight (id, benefit_text, "order", product_id, icon, spec_label) VALUES (90, 'Easy Setup with Any Television', 3, '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74', 'generic', 'Dedicated TV Gaming Console');


--
-- Data for Name: products_productvariant; Type: TABLE DATA; Schema: public; Owner: ecommerce_admin
--

INSERT INTO public.products_productvariant (uid, created_at, updated_at, sku, price, mrp, stock_qty, is_default, product_id, discount_percent, cost_price, "order") VALUES ('c7f87bf9-14db-4af3-9a20-4c6d85fbc99e', '2026-03-14 10:35:51.458+05:30', '2026-04-20 01:04:26.220911+05:30', 'ONEPLUSNORDCE55G-BLACKINFINITY-128GB-8GB-C508', 2000.00, 3000.00, 9, true, '01777bcb-cdf2-4159-832d-ab1f777433df', 33, 24899.00, 0);
INSERT INTO public.products_productvariant (uid, created_at, updated_at, sku, price, mrp, stock_qty, is_default, product_id, discount_percent, cost_price, "order") VALUES ('a61224ce-5395-499e-a3ef-6eb0e38717e2', '2026-07-24 16:12:04.342088+05:30', '2026-07-24 16:12:04.342097+05:30', 'SONYPLAYSTATION51TBSSDDIGITALEDITIONSLIMGAMINGCONSOLE-WHITE-1TB-DB57', 49990.00, 0.00, 81, true, '005825f1-df34-4188-88d1-773e1d0e54c7', 0, 0.00, 0);
INSERT INTO public.products_productvariant (uid, created_at, updated_at, sku, price, mrp, stock_qty, is_default, product_id, discount_percent, cost_price, "order") VALUES ('982b94ea-e220-4b55-80a7-99261c75cbff', '2026-07-24 16:22:44.275165+05:30', '2026-07-24 16:22:44.275175+05:30', 'SONYDUALSENSEWIRELESSCONTROLLERFORPLAYSTATION5-6549', 6390.00, 0.00, 6, true, '8546b72f-975f-4d5e-a0e3-51b9ac43c955', 0, 0.00, 0);
INSERT INTO public.products_productvariant (uid, created_at, updated_at, sku, price, mrp, stock_qty, is_default, product_id, discount_percent, cost_price, "order") VALUES ('d6be6931-8efc-4937-a698-ec1398541cd5', '2026-07-24 16:28:41.522647+05:30', '2026-07-24 16:28:41.522657+05:30', 'SONYDUALSENSEWIRELESSGAMINGCONTROLLERFORPLAYSTATION5-1F97', 6849.00, 0.00, 97, true, 'bbb37a80-9030-41fc-af7a-20a189eaa54e', 0, 0.00, 0);
INSERT INTO public.products_productvariant (uid, created_at, updated_at, sku, price, mrp, stock_qty, is_default, product_id, discount_percent, cost_price, "order") VALUES ('48af3735-49d0-4094-9280-3f2ec52f7ee6', '2026-07-24 16:59:05.778223+05:30', '2026-07-24 16:59:05.778234+05:30', 'SONYPORTALREMOTEFORPLAYSTATION5-1314', 18990.00, 0.00, 56, true, '5ed3cbb5-a104-49d2-b3ca-d70b7d16c2e0', 0, 0.00, 0);
INSERT INTO public.products_productvariant (uid, created_at, updated_at, sku, price, mrp, stock_qty, is_default, product_id, discount_percent, cost_price, "order") VALUES ('77ac31fa-ffd0-4e25-bda8-f4c8e17e1d06', '2026-03-14 10:32:38.957+05:30', '2026-04-12 15:09:19.677893+05:30', 'SAMSUNGGALAXYS26ULTRA5G-SKYBLUE-512GB-12GB-F8AD', 159999.00, 0.00, 97, true, 'aaa4f030-8739-4929-8065-864222f043a2', 0, 159899.00, 0);
INSERT INTO public.products_productvariant (uid, created_at, updated_at, sku, price, mrp, stock_qty, is_default, product_id, discount_percent, cost_price, "order") VALUES ('b593c8ce-ae3f-4cf6-b6f9-d7525b57b3a1', '2026-07-24 18:37:29.863173+05:30', '2026-07-24 18:37:29.863182+05:30', 'AMKETTEEVOFOX32GBSSDGAMINGCONSOLEWITHASPHALT8BADLANDBEACHBUGGYRACINGBOMBHUNTERSBOMBSQUADBRICKBREAKERPROCOMMUTECROSSYROAD-7BA3', 9999.00, 10999.00, 0, true, '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74', 9, 0.00, 0);
INSERT INTO public.products_productvariant (uid, created_at, updated_at, sku, price, mrp, stock_qty, is_default, product_id, discount_percent, cost_price, "order") VALUES ('d419b806-3560-421e-a56a-ad7d8e3da955', '2026-03-14 10:32:04.604+05:30', '2026-04-12 15:09:19.684917+05:30', 'SAMSUNGGALAXYS255G-ICYBLUE-256GB-12GB-46F4', 74999.00, 80999.00, 61, true, '8abfe004-b8fa-4075-87da-ae4f33c52507', 7, 74899.00, 0);
INSERT INTO public.products_productvariant (uid, created_at, updated_at, sku, price, mrp, stock_qty, is_default, product_id, discount_percent, cost_price, "order") VALUES ('f5877b0e-262a-45cd-b57b-4c1d05391489', '2026-03-14 10:25:32.269+05:30', '2026-04-12 15:09:19.689039+05:30', 'DELLDC15255AMDRYZEN5THINLIGHTLAPTOP-PLATINUMSILVER-156-AMDRADEONGRAPHICS-16GB-512GB-7DE6', 53990.00, 58488.00, 18, true, 'e133533e-6f3b-409e-8961-92a266a007c8', 8, 53890.00, 0);
INSERT INTO public.products_productvariant (uid, created_at, updated_at, sku, price, mrp, stock_qty, is_default, product_id, discount_percent, cost_price, "order") VALUES ('f5f92e66-5e0b-46f0-844e-3cd90771ed5a', '2026-03-14 10:29:52.548+05:30', '2026-04-12 15:09:19.691751+05:30', 'DELLG155530INTELCOREI513THGENGAMINGLAPTOPWITHRGBKEYBOARD-DARKSHADOWGRAYWITHBLACKTHERMALSHELF-156-GEFORCERTX3050-16GB-512GB-80EE', 80990.00, 107199.00, 46, true, '73d9bce0-7967-4871-b01e-03741a8fce8c', 24, 80890.00, 0);
INSERT INTO public.products_productvariant (uid, created_at, updated_at, sku, price, mrp, stock_qty, is_default, product_id, discount_percent, cost_price, "order") VALUES ('00412c6b-8ca9-4159-9887-7f980c4e7839', '2026-03-14 10:27:55.147+05:30', '2026-04-12 15:09:19.659155+05:30', 'DELL15INTELCOREI513THGENTHINLIGHTLAPTOP-PLATINUMSILVER-156-INTELUHDGRAPHICS-16GB-512GB-B09B', 63990.00, 73410.00, 10, true, '61b69d51-08e2-4f85-8117-e6d10b23f1a9', 13, 63890.00, 0);
INSERT INTO public.products_productvariant (uid, created_at, updated_at, sku, price, mrp, stock_qty, is_default, product_id, discount_percent, cost_price, "order") VALUES ('0ef1d0a8-d0e5-449e-94a3-350b042e6c5c', '2026-03-14 10:29:03.457+05:30', '2026-04-12 15:09:19.662953+05:30', 'ASUSVIVOBOOKGO14E1404FAEB901WSAMDRYZEN37320ULAPTOP-MIXEDBLACK-14-AMDRADEONGRAPHICS-8GB-512GB-FEED', 35990.00, 44990.00, 21, true, '25bdcdbb-5736-4d74-a80d-485273e67ae8', 20, 35890.00, 0);
INSERT INTO public.products_productvariant (uid, created_at, updated_at, sku, price, mrp, stock_qty, is_default, product_id, discount_percent, cost_price, "order") VALUES ('39a2044d-5cce-451d-83d8-aa5caab6a7ee', '2026-03-14 10:31:11.611+05:30', '2026-04-12 15:09:19.667317+05:30', 'GOOGLEPIXEL10PRO5G-OBSIDIAN-256GB-16GB-E392', 109999.00, 0.00, 75, true, '21aafb22-5027-4c30-ac95-9c8abfb54379', 0, 109899.00, 0);
INSERT INTO public.products_productvariant (uid, created_at, updated_at, sku, price, mrp, stock_qty, is_default, product_id, discount_percent, cost_price, "order") VALUES ('40310ee6-fbcd-417d-8379-8f19445a4e2c', '2026-03-15 01:32:20.325+05:30', '2026-04-12 15:09:19.66983+05:30', 'GOOGLEPIXELWATCH4WIFIBLUETOOTHWEAROS60SMARTWATCH-OBSIDIAN-MATTEBLACK-BLUETOOTHWIFI-45MM-661C', 43900.00, 0.00, 47, true, '8dcbf41b-3f39-476c-ab36-1464378373b6', 0, 43800.00, 0);
INSERT INTO public.products_productvariant (uid, created_at, updated_at, sku, price, mrp, stock_qty, is_default, product_id, discount_percent, cost_price, "order") VALUES ('520795bb-6da2-4a04-ab1a-025a3468ca36', '2026-03-14 10:35:21.275+05:30', '2026-04-12 15:09:19.672111+05:30', 'SAMSUNGGALAXYS25ULTRA5G-TITANIUMBLACK-256GB-12GB-CA8C', 129999.00, 0.00, 69, true, '4bce431d-d1a0-4248-95c5-39d2239cafd1', 0, 129899.00, 0);
INSERT INTO public.products_productvariant (uid, created_at, updated_at, sku, price, mrp, stock_qty, is_default, product_id, discount_percent, cost_price, "order") VALUES ('588805b8-59ff-44dc-909c-7c6377878f8d', '2026-03-14 10:28:40.921+05:30', '2026-04-12 15:09:19.674567+05:30', 'LENOVOIDEAPADFLEX514ABR8AMDRYZEN7TOUCHSCREEN2IN1LAPTOP-ARCTICGREY-14-AMDRADEONGRAPHICS-16GB-512GB-01F5', 64490.00, 93690.00, 3, true, '11a76519-6fdd-4166-b079-64f3bfd0eded', 31, 64390.00, 0);


--
-- Data for Name: products_productimage; Type: TABLE DATA; Schema: public; Owner: ecommerce_admin
--

INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (226, 'ecommerce/products/cb7fbghpgie161x0gj52', true, 'a61224ce-5395-499e-a3ef-6eb0e38717e2', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (227, 'ecommerce/products/fzhrfqrzparuyqit08qi', false, 'a61224ce-5395-499e-a3ef-6eb0e38717e2', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (132, 'image/upload/ecommerce/products/rfksrismp8yptm6meju2', true, 'f5877b0e-262a-45cd-b57b-4c1d05391489', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (133, 'image/upload/ecommerce/products/zhqirwukgnbi4vljlern', false, 'f5877b0e-262a-45cd-b57b-4c1d05391489', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (134, 'image/upload/ecommerce/products/pvrddljudivx3m4jmomx', false, 'f5877b0e-262a-45cd-b57b-4c1d05391489', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (135, 'image/upload/ecommerce/products/jfvffow7pvwkyqcwlu9w', false, 'f5877b0e-262a-45cd-b57b-4c1d05391489', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (136, 'image/upload/ecommerce/products/fy1gz9xqg8q9fb82jpqr', false, 'f5877b0e-262a-45cd-b57b-4c1d05391489', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (137, 'image/upload/ecommerce/products/hfpedd9mgb2drqwvbnxi', false, 'f5877b0e-262a-45cd-b57b-4c1d05391489', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (138, 'image/upload/ecommerce/products/rp5hj515xdf6hux03org', false, 'f5877b0e-262a-45cd-b57b-4c1d05391489', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (139, 'image/upload/ecommerce/products/lh3it1shgsop4kuzzdaw', true, '00412c6b-8ca9-4159-9887-7f980c4e7839', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (140, 'image/upload/ecommerce/products/mitpyzreaeozxcd9ll8x', false, '00412c6b-8ca9-4159-9887-7f980c4e7839', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (141, 'image/upload/ecommerce/products/suvyfovocussebtljis1', false, '00412c6b-8ca9-4159-9887-7f980c4e7839', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (142, 'image/upload/ecommerce/products/pqljlkbvdw67oe5oryzq', false, '00412c6b-8ca9-4159-9887-7f980c4e7839', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (143, 'image/upload/ecommerce/products/xlrlnamudalvvmnvvkk5', true, '588805b8-59ff-44dc-909c-7c6377878f8d', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (144, 'image/upload/ecommerce/products/usxvxgmxaju8tflrsv16', false, '588805b8-59ff-44dc-909c-7c6377878f8d', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (145, 'image/upload/ecommerce/products/rdodhokihgmycg4dssu6', false, '588805b8-59ff-44dc-909c-7c6377878f8d', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (146, 'image/upload/ecommerce/products/nf6v8cekvvkrlfzszoif', false, '588805b8-59ff-44dc-909c-7c6377878f8d', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (147, 'image/upload/ecommerce/products/t6bpkqmoulyma1izpmjj', true, '0ef1d0a8-d0e5-449e-94a3-350b042e6c5c', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (148, 'image/upload/ecommerce/products/yz6rsauue6zlassi9i8w', false, '0ef1d0a8-d0e5-449e-94a3-350b042e6c5c', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (149, 'image/upload/ecommerce/products/ye6fjxdioywr7ll17pqn', false, '0ef1d0a8-d0e5-449e-94a3-350b042e6c5c', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (150, 'image/upload/ecommerce/products/dn2lutmqhccverpmsynv', false, '0ef1d0a8-d0e5-449e-94a3-350b042e6c5c', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (151, 'image/upload/ecommerce/products/f7mrine9uxokwzxjso7k', true, 'f5f92e66-5e0b-46f0-844e-3cd90771ed5a', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (152, 'image/upload/ecommerce/products/b4zgdofujdsomsoxrzid', false, 'f5f92e66-5e0b-46f0-844e-3cd90771ed5a', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (153, 'image/upload/ecommerce/products/fuvtrqgdq2racesjjgi6', false, 'f5f92e66-5e0b-46f0-844e-3cd90771ed5a', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (154, 'image/upload/ecommerce/products/ko076an0vzbelwly0gnu', false, 'f5f92e66-5e0b-46f0-844e-3cd90771ed5a', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (155, 'image/upload/ecommerce/products/orev2mdpwiztsx7bdmgh', true, '39a2044d-5cce-451d-83d8-aa5caab6a7ee', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (156, 'image/upload/ecommerce/products/pdd5cmrzqwpn0kq6omfg', false, '39a2044d-5cce-451d-83d8-aa5caab6a7ee', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (157, 'image/upload/ecommerce/products/bqahdaywh0vynqr3ig4h', false, '39a2044d-5cce-451d-83d8-aa5caab6a7ee', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (158, 'image/upload/ecommerce/products/ilmirimco0hcjscvqzex', false, '39a2044d-5cce-451d-83d8-aa5caab6a7ee', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (159, 'image/upload/ecommerce/products/t0mkmclbungoy4qeympk', true, 'd419b806-3560-421e-a56a-ad7d8e3da955', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (228, 'ecommerce/products/wvp0c3ucqznlexji0uv6', false, 'a61224ce-5395-499e-a3ef-6eb0e38717e2', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (229, 'ecommerce/products/qjrbsmapagvffwwsw0cu', false, 'a61224ce-5395-499e-a3ef-6eb0e38717e2', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (234, 'ecommerce/products/acbvxhpub8orwsr21guq', true, 'd6be6931-8efc-4937-a698-ec1398541cd5', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (235, 'ecommerce/products/bqdt3lqfnwn0nul6nxtp', false, 'd6be6931-8efc-4937-a698-ec1398541cd5', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (236, 'ecommerce/products/ea0llcoh91homdidqwb1', false, 'd6be6931-8efc-4937-a698-ec1398541cd5', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (237, 'ecommerce/products/bvzc6pdjyrjffyf2hpzk', false, 'd6be6931-8efc-4937-a698-ec1398541cd5', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (242, 'ecommerce/products/qzkobfumd1fdehetdgdz', true, 'b593c8ce-ae3f-4cf6-b6f9-d7525b57b3a1', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (243, 'ecommerce/products/s8lprdtuzkp2dzlzkznd', false, 'b593c8ce-ae3f-4cf6-b6f9-d7525b57b3a1', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (244, 'ecommerce/products/rsht0dxeuwcdtxvxk63k', false, 'b593c8ce-ae3f-4cf6-b6f9-d7525b57b3a1', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (245, 'ecommerce/products/qd5m5fidoqezriqgwksv', false, 'b593c8ce-ae3f-4cf6-b6f9-d7525b57b3a1', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (160, 'image/upload/ecommerce/products/bh2bu3zbhkny54x4mjjd', false, 'd419b806-3560-421e-a56a-ad7d8e3da955', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (161, 'image/upload/ecommerce/products/vplb9n9uz4ywvnzmw5ky', false, 'd419b806-3560-421e-a56a-ad7d8e3da955', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (162, 'image/upload/ecommerce/products/ulwb66fc40fbjymtq2rh', false, 'd419b806-3560-421e-a56a-ad7d8e3da955', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (163, 'image/upload/ecommerce/products/soagg8umwya4zwzcbtof', true, '77ac31fa-ffd0-4e25-bda8-f4c8e17e1d06', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (164, 'image/upload/ecommerce/products/ealmxliqi0qytfqk1aym', false, '77ac31fa-ffd0-4e25-bda8-f4c8e17e1d06', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (165, 'image/upload/ecommerce/products/c7chxlyz9pbgoiwunpj7', false, '77ac31fa-ffd0-4e25-bda8-f4c8e17e1d06', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (166, 'image/upload/ecommerce/products/qvypqbaany4r4wbcep8o', false, '77ac31fa-ffd0-4e25-bda8-f4c8e17e1d06', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (167, 'image/upload/ecommerce/products/t9jagoyp7wtmhesx7i8n', true, '520795bb-6da2-4a04-ab1a-025a3468ca36', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (168, 'image/upload/ecommerce/products/xdudvr2uq2q5lv9imt6n', false, '520795bb-6da2-4a04-ab1a-025a3468ca36', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (169, 'image/upload/ecommerce/products/clzrlr61eh3vppnphbdt', false, '520795bb-6da2-4a04-ab1a-025a3468ca36', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (170, 'image/upload/ecommerce/products/sqanz5giicmbxewlkgi7', false, '520795bb-6da2-4a04-ab1a-025a3468ca36', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (175, 'image/upload/ecommerce/products/sikig3po9mlecxoltcdv', true, '40310ee6-fbcd-417d-8379-8f19445a4e2c', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (176, 'image/upload/ecommerce/products/vqdpvzo4azhshzvvfldp', false, '40310ee6-fbcd-417d-8379-8f19445a4e2c', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (177, 'image/upload/ecommerce/products/hqawpdpx1jp3fx8vpgmk', false, '40310ee6-fbcd-417d-8379-8f19445a4e2c', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (178, 'image/upload/ecommerce/products/brn9id11fkgbxnhcvqad', false, '40310ee6-fbcd-417d-8379-8f19445a4e2c', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (171, 'image/upload/ecommerce/products/qpcnluw9twqwyl6uoe7y', true, 'c7f87bf9-14db-4af3-9a20-4c6d85fbc99e', 1);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (172, 'image/upload/ecommerce/products/hvfddvtis2k7jmch14w5', false, 'c7f87bf9-14db-4af3-9a20-4c6d85fbc99e', 3);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (173, 'image/upload/ecommerce/products/ddbamdcnlkb8jbgsut5v', false, 'c7f87bf9-14db-4af3-9a20-4c6d85fbc99e', 2);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (174, 'image/upload/ecommerce/products/jzc3odh163opdkh8aizg', false, 'c7f87bf9-14db-4af3-9a20-4c6d85fbc99e', 4);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (230, 'ecommerce/products/yxl7cmbkpln8g8sed6nk', true, '982b94ea-e220-4b55-80a7-99261c75cbff', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (231, 'ecommerce/products/cwti01pxnblps4q803vq', false, '982b94ea-e220-4b55-80a7-99261c75cbff', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (232, 'ecommerce/products/nmkowr2hhdflbrysme8w', false, '982b94ea-e220-4b55-80a7-99261c75cbff', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (233, 'ecommerce/products/gnshchi2p2dmkqmk6mjx', false, '982b94ea-e220-4b55-80a7-99261c75cbff', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (238, 'ecommerce/products/fqfgxadueo8bzcco0coj', true, '48af3735-49d0-4094-9280-3f2ec52f7ee6', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (239, 'ecommerce/products/bcynamnjplbhfwm8b8yk', false, '48af3735-49d0-4094-9280-3f2ec52f7ee6', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (240, 'ecommerce/products/bvh6zb5vtgyrgprwmvrn', false, '48af3735-49d0-4094-9280-3f2ec52f7ee6', 0);
INSERT INTO public.products_productimage (id, image, is_main, variant_id, "order") VALUES (241, 'ecommerce/products/ilnjlsjubj98untlfgvp', false, '48af3735-49d0-4094-9280-3f2ec52f7ee6', 0);


--
-- Data for Name: products_specificationgroup; Type: TABLE DATA; Schema: public; Owner: ecommerce_admin
--

INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (474, 'Laptop Category', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (475, 'Manufacturer Details', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (476, 'Product Dimensions (Open)', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (477, 'Operating System', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (478, 'Laptop Screen Specifications', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (479, 'Laptop Processor Details', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (480, 'Internal Memory', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (481, 'Storage Specification', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (482, 'Graphic Processor', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (483, 'Sound', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (484, 'Ports & Slots', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (485, 'Network Connectivity', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (486, 'Laptop Camera Type', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (487, 'Keyboard Specification', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (488, 'Additional Features', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (489, 'Laptop Battery', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (490, 'Charging', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (491, 'Materials & Durability', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (492, 'Aesthetics', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (493, 'In The Box', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (494, 'After Sales & Services', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (495, 'Company Contact Information', 'e133533e-6f3b-409e-8961-92a266a007c8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (496, 'Laptop Category', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (497, 'Manufacturer Details', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (498, 'Product Dimensions (Open)', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (499, 'Operating System', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (500, 'Laptop Screen Specifications', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (501, 'Laptop Processor Details', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (502, 'Internal Memory', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (503, 'Storage Specification', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (504, 'Graphic Processor', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (505, 'Sound', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (506, 'Ports & Slots', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (507, 'Network Connectivity', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (508, 'Laptop Camera Type', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (509, 'Keyboard Specification', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (510, 'Additional Features', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (511, 'Laptop Battery', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (512, 'Charging', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (513, 'Plug Details', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (514, 'Materials & Durability', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (515, 'Aesthetics', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (516, 'In The Box', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (517, 'After Sales & Services', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (518, 'Company Contact Information', '61b69d51-08e2-4f85-8117-e6d10b23f1a9');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (519, 'Laptop Category', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (520, 'Manufacturer Details', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (521, 'Product Dimensions (Open)', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (522, 'Operating System', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (523, 'Laptop Screen Specifications', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (524, 'Laptop Processor Details', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (525, 'Internal Memory', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (526, 'Storage Specification', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (527, 'Graphic Processor', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (528, 'Sound', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (529, 'Ports & Slots', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (530, 'Network Connectivity', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (531, 'Laptop Camera Type', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (532, 'Keyboard Specification', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (533, 'Mouse Specification', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (534, 'Access Control And Security', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (535, 'Additional Features', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (536, 'Laptop Battery', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (537, 'Charging', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (538, 'Plug Details', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (539, 'Materials & Durability', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (540, 'Aesthetics', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (541, 'In The Box', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (542, 'After Sales & Services', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (543, 'Certification', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (544, 'Company Contact Information', '11a76519-6fdd-4166-b079-64f3bfd0eded');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (545, 'Laptop Category', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (546, 'Manufacturer Details', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (547, 'Product Dimensions (Open)', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (548, 'Operating System', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (549, 'Laptop Screen Specifications', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (550, 'Laptop Processor Details', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (551, 'Internal Memory', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (552, 'Storage Specification', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (553, 'Graphic Processor', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (554, 'Sound', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (555, 'Ports & Slots', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (556, 'Network Connectivity', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (557, 'Laptop Camera Type', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (558, 'Keyboard Specification', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (559, 'Mouse Specification', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (560, 'Access Control And Security', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (561, 'Additional Features', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (562, 'Laptop Battery', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (563, 'Charging', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (564, 'Plug Details', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (565, 'Materials & Durability', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (566, 'Aesthetics', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (567, 'In The Box', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (568, 'After Sales & Services', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (569, 'Certification', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (570, 'Company Contact Information', '25bdcdbb-5736-4d74-a80d-485273e67ae8');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (571, 'Laptop Category', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (572, 'Manufacturer Details', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (573, 'Product Dimensions (Open)', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (574, 'Operating System', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (575, 'Laptop Screen Specifications', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (576, 'Laptop Processor Details', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (577, 'Internal Memory', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (578, 'Storage Specification', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (579, 'Graphic Processor', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (580, 'Sound', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (581, 'Ports & Slots', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (582, 'Network Connectivity', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (583, 'Laptop Camera Type', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (584, 'Keyboard Specification', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (585, 'Additional Features', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (586, 'Laptop Battery', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (587, 'Charging', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (588, 'Aesthetics', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (589, 'In The Box', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (590, 'After Sales & Services', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (591, 'Company Contact Information', '73d9bce0-7967-4871-b01e-03741a8fce8c');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (592, 'Mobile Category', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (593, 'Manufacturer Details', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (594, 'Product Dimensions (Open)', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (595, 'Operating System', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (596, 'Processor Details', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (597, 'Storage Specifications', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (598, 'Screen Specifications', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (599, 'Sound', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (600, 'Smartphone Functions', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (601, 'Physical Attributes', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (602, 'SIM Details', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (603, 'Network Technology', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (604, 'Network Connectivity', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (605, 'Camera', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (606, 'Additional Features', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (607, 'Battery', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (608, 'Charging', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (609, 'Materials & Durability', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (610, 'Aesthetics', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (611, 'In The Box', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (612, 'After Sales & Services', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (613, 'Company Contact Information', '21aafb22-5027-4c30-ac95-9c8abfb54379');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (614, 'Mobile Category', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (615, 'Manufacturer Details', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (616, 'Product Dimensions (Open)', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (617, 'Operating System', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (618, 'Processor Details', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (619, 'Storage Specifications', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (620, 'Screen Specifications', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (621, 'Sound', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (622, 'Smartphone Functions', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (623, 'Physical Attributes', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (624, 'SIM Details', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (625, 'Network Technology', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (626, 'Network Connectivity', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (627, 'Camera', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (628, 'Access Control And Security', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (629, 'Additional Features', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (630, 'Battery', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (631, 'Charging', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (632, 'Materials & Durability', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (633, 'Aesthetics', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (634, 'In The Box', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (635, 'After Sales & Services', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (636, 'Company Contact Information', '8abfe004-b8fa-4075-87da-ae4f33c52507');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (637, 'Mobile Category', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (638, 'Manufacturer Details', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (639, 'Product Dimensions (Open)', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (640, 'Operating System', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (641, 'Processor Details', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (642, 'Storage Specifications', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (643, 'Screen Specifications', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (644, 'Sound', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (645, 'Smartphone Functions', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (646, 'Physical Attributes', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (647, 'SIM Details', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (648, 'Network Technology', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (649, 'Network Connectivity', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (650, 'Camera', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (651, 'Access Control And Security', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (652, 'Additional Features', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (653, 'Battery', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (654, 'Charging', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (655, 'Materials & Durability', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (656, 'Aesthetics', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (657, 'In The Box', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (658, 'After Sales & Services', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (659, 'Company Contact Information', 'aaa4f030-8739-4929-8065-864222f043a2');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (660, 'Mobile Category', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (661, 'Manufacturer Details', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (662, 'Product Dimensions (Open)', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (663, 'Operating System', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (664, 'Processor Details', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (665, 'Storage Specifications', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (666, 'Screen Specifications', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (667, 'Sound', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (668, 'Smartphone Functions', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (669, 'Physical Attributes', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (670, 'SIM Details', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (671, 'Network Technology', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (672, 'Network Connectivity', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (673, 'Camera', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (674, 'Access Control And Security', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (675, 'Additional Features', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (676, 'Battery', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (677, 'Charging', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (678, 'Materials & Durability', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (679, 'Aesthetics', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (680, 'In The Box', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (681, 'After Sales & Services', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (682, 'Company Contact Information', '4bce431d-d1a0-4248-95c5-39d2239cafd1');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (683, 'Mobile Category', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (684, 'Manufacturer Details', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (685, 'Product Dimensions (Open)', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (686, 'Operating System', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (687, 'Processor Details', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (688, 'Storage Specifications', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (689, 'Screen Specifications', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (690, 'Sound', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (691, 'Smartphone Functions', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (692, 'Physical Attributes', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (693, 'SIM Details', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (694, 'Network Technology', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (695, 'Network Connectivity', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (696, 'Camera', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (697, 'Access Control And Security', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (698, 'Additional Features', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (699, 'Battery', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (700, 'Charging', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (701, 'Aesthetics', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (702, 'In The Box', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (703, 'After Sales & Services', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (704, 'Certification', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (705, 'Company Contact Information', '01777bcb-cdf2-4159-832d-ab1f777433df');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (706, 'Product Category', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (707, 'Manufacturer Details', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (708, 'Product Dimensions (Open)', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (709, 'Features & Functions', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (710, 'Physical Attributes', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (711, 'Mic Specifications', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (712, 'Screen Specifications', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (713, 'Operating System', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (714, 'Processor Details', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (715, 'Storage Specifications', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (716, 'Sound', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (717, 'Network Connectivity', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (718, 'Additional Features', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (719, 'Battery Details', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (720, 'Charging', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (721, 'Materials & Durability', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (722, 'Aesthetics', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (723, 'In The Box', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (724, 'After Sales & Services', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (725, 'Company Contact Information', '8dcbf41b-3f39-476c-ab36-1464378373b6');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (786, 'Product Category', '005825f1-df34-4188-88d1-773e1d0e54c7');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (787, 'Manufacturer Details', '005825f1-df34-4188-88d1-773e1d0e54c7');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (788, 'Product Dimensions (Open)', '005825f1-df34-4188-88d1-773e1d0e54c7');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (789, 'Internal Memory', '005825f1-df34-4188-88d1-773e1d0e54c7');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (790, 'Storage Specifications', '005825f1-df34-4188-88d1-773e1d0e54c7');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (791, 'Sound', '005825f1-df34-4188-88d1-773e1d0e54c7');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (792, 'Ports & Slots', '005825f1-df34-4188-88d1-773e1d0e54c7');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (793, 'Network Connectivity', '005825f1-df34-4188-88d1-773e1d0e54c7');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (794, 'Controller Specifications', '005825f1-df34-4188-88d1-773e1d0e54c7');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (795, 'Additional Features', '005825f1-df34-4188-88d1-773e1d0e54c7');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (796, 'Charging', '005825f1-df34-4188-88d1-773e1d0e54c7');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (797, 'Materials & Durability', '005825f1-df34-4188-88d1-773e1d0e54c7');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (798, 'Aesthetics', '005825f1-df34-4188-88d1-773e1d0e54c7');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (799, 'In The Box', '005825f1-df34-4188-88d1-773e1d0e54c7');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (800, 'After Sales & Services', '005825f1-df34-4188-88d1-773e1d0e54c7');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (801, 'Company Contact Information', '005825f1-df34-4188-88d1-773e1d0e54c7');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (802, 'Product Category', '8546b72f-975f-4d5e-a0e3-51b9ac43c955');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (803, 'Manufacturer Details', '8546b72f-975f-4d5e-a0e3-51b9ac43c955');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (804, 'Product Dimensions (Open)', '8546b72f-975f-4d5e-a0e3-51b9ac43c955');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (805, 'Keyboard Features', '8546b72f-975f-4d5e-a0e3-51b9ac43c955');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (806, 'Mouse Features', '8546b72f-975f-4d5e-a0e3-51b9ac43c955');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (807, 'Mic Specifications', '8546b72f-975f-4d5e-a0e3-51b9ac43c955');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (808, 'Features', '8546b72f-975f-4d5e-a0e3-51b9ac43c955');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (809, 'Physical Attributes', '8546b72f-975f-4d5e-a0e3-51b9ac43c955');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (810, 'Ports & Slots', '8546b72f-975f-4d5e-a0e3-51b9ac43c955');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (811, 'Network Connectivity', '8546b72f-975f-4d5e-a0e3-51b9ac43c955');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (812, 'Battery Details', '8546b72f-975f-4d5e-a0e3-51b9ac43c955');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (813, 'Charging', '8546b72f-975f-4d5e-a0e3-51b9ac43c955');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (814, 'Aesthetics', '8546b72f-975f-4d5e-a0e3-51b9ac43c955');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (815, 'In The Box', '8546b72f-975f-4d5e-a0e3-51b9ac43c955');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (816, 'After Sales & Services', '8546b72f-975f-4d5e-a0e3-51b9ac43c955');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (817, 'Company Contact Information', '8546b72f-975f-4d5e-a0e3-51b9ac43c955');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (818, 'Product Category', 'bbb37a80-9030-41fc-af7a-20a189eaa54e');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (819, 'Manufacturer Details', 'bbb37a80-9030-41fc-af7a-20a189eaa54e');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (820, 'Product Dimensions (Open)', 'bbb37a80-9030-41fc-af7a-20a189eaa54e');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (821, 'Keyboard Features', 'bbb37a80-9030-41fc-af7a-20a189eaa54e');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (822, 'Sound', 'bbb37a80-9030-41fc-af7a-20a189eaa54e');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (823, 'Mic Specifications', 'bbb37a80-9030-41fc-af7a-20a189eaa54e');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (824, 'Features', 'bbb37a80-9030-41fc-af7a-20a189eaa54e');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (825, 'Physical Attributes', 'bbb37a80-9030-41fc-af7a-20a189eaa54e');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (826, 'Ports & Slots', 'bbb37a80-9030-41fc-af7a-20a189eaa54e');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (827, 'Network Connectivity', 'bbb37a80-9030-41fc-af7a-20a189eaa54e');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (828, 'Battery Details', 'bbb37a80-9030-41fc-af7a-20a189eaa54e');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (829, 'Charging', 'bbb37a80-9030-41fc-af7a-20a189eaa54e');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (830, 'Materials & Durability', 'bbb37a80-9030-41fc-af7a-20a189eaa54e');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (831, 'Aesthetics', 'bbb37a80-9030-41fc-af7a-20a189eaa54e');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (832, 'In The Box', 'bbb37a80-9030-41fc-af7a-20a189eaa54e');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (833, 'After Sales & Services', 'bbb37a80-9030-41fc-af7a-20a189eaa54e');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (834, 'Company Contact Information', 'bbb37a80-9030-41fc-af7a-20a189eaa54e');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (835, 'Product Category', '5ed3cbb5-a104-49d2-b3ca-d70b7d16c2e0');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (836, 'Manufacturer Details', '5ed3cbb5-a104-49d2-b3ca-d70b7d16c2e0');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (837, 'Product Dimensions (Open)', '5ed3cbb5-a104-49d2-b3ca-d70b7d16c2e0');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (838, 'Mouse Features', '5ed3cbb5-a104-49d2-b3ca-d70b7d16c2e0');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (839, 'Features', '5ed3cbb5-a104-49d2-b3ca-d70b7d16c2e0');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (840, 'Physical Attributes', '5ed3cbb5-a104-49d2-b3ca-d70b7d16c2e0');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (841, 'Smart Functions', '5ed3cbb5-a104-49d2-b3ca-d70b7d16c2e0');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (842, 'Device Screen Specifications', '5ed3cbb5-a104-49d2-b3ca-d70b7d16c2e0');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (843, 'Network Connectivity', '5ed3cbb5-a104-49d2-b3ca-d70b7d16c2e0');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (844, 'Battery Details', '5ed3cbb5-a104-49d2-b3ca-d70b7d16c2e0');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (845, 'Aesthetics', '5ed3cbb5-a104-49d2-b3ca-d70b7d16c2e0');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (846, 'In The Box', '5ed3cbb5-a104-49d2-b3ca-d70b7d16c2e0');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (847, 'After Sales & Services', '5ed3cbb5-a104-49d2-b3ca-d70b7d16c2e0');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (848, 'Company Contact Information', '5ed3cbb5-a104-49d2-b3ca-d70b7d16c2e0');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (849, 'Product Category', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (850, 'Manufacturer Details', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (851, 'Product Dimensions (Open)', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (852, 'Processor Details', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (853, 'Graphic Specifications', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (854, 'Internal Memory', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (855, 'Storage Specifications', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (856, 'Sound', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (857, 'Smart Functions', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (858, 'Console DeviceScreen Specifications', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (859, 'Ports & Slots', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (860, 'Network Connectivity', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (861, 'Controller Specifications', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (862, 'Additional Features', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (863, 'Battery Details', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (864, 'Charging', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (865, 'Plug Details', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (866, 'Aesthetics', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (867, 'In The Box', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (868, 'After Sales & Services', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');
INSERT INTO public.products_specificationgroup (id, name, product_id) VALUES (869, 'Company Contact Information', '78965c8e-ef5a-4b49-bbfc-5ff019e0ce74');


--
-- Data for Name: products_specificationitem; Type: TABLE DATA; Schema: public; Owner: ecommerce_admin
--

INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1738, 'Laptop Type', 'Notebook', 474);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1739, 'Suitable For', 'Everyday Use  | Home  | Office Use', 474);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1740, 'Brand', 'Dell', 475);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1741, 'Model Series', 'DC15255', 475);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1742, 'Model Number', 'DC15255', 475);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1743, 'Dimensions In CM (WxDxH)', '35.80 x 23.50 x 1.89', 476);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1744, 'Product Weight', '1.66 Kg', 476);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1745, 'Dimensions In Inches (WxDxH)', '14.09 x 9.25 x 0.74', 476);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1746, 'OS Type', 'Windows OS', 477);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1747, 'Operating System', 'Windows 11', 477);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1748, 'Display Size (In Inches)', '15.6 Inches', 478);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1749, 'Display Size (In Cms)', '39.62 cm', 478);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1750, 'Display Type', 'FHD', 478);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1751, 'Screen Resolution', '1920 x 1080 pixels', 478);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1752, 'Aspect Ratio', '16:09', 478);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1753, 'Touch Screen', 'No', 478);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1754, 'Refresh Rate', '60 Hz', 478);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1755, 'Processor Brand', 'AMD', 479);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1756, 'Processor Type', 'Ryzen 5', 479);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1757, 'Processor Variant', '7530U', 479);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1758, 'Number Of Cores', '6-cores', 479);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1759, 'Processor Speed', '4.5 GHz', 479);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1760, 'Maximum Turbo Speed', '4.5 GHz', 479);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1761, 'Cache', '19 MB', 479);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1762, 'Type of RAM', 'DDR4', 480);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1763, 'RAM', '16GB', 480);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1764, 'Storage Type', 'M.2 PCIe NVMe SSD', 481);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1765, 'HDD Capacity', 'No HDD', 481);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1766, 'SSD Capacity', '512GB', 481);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1767, 'GPU Brand', 'AMD', 482);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1768, 'GPU Model', 'AMD Radeon Graphics', 482);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1769, 'Graphic Processor Type', 'Integrated', 482);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1770, 'Dedicated Graphics Memory', 'Shared Memory', 482);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1771, 'Speaker Capacity', '4 Watts', 483);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1772, 'Speaker Type', 'Stereo Speakers', 483);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1773, 'Audio Jack Port', '3.5mm', 483);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1774, 'Number Of USB Ports', '2', 484);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1775, 'Number Of HDMI Ports', '1', 484);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1776, 'HDMI Type', 'HDMI', 484);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1777, 'USB Types Supported', 'USB 3.2  | USB 2.0  | USB 3.2 (Type-C)', 484);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1778, 'External Card Supported', 'Yes', 484);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1779, 'Bluetooth Supported', 'Yes', 485);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1780, 'WiFi Specifications', 'IEEE 802.11a/b/g/n/ac/ax', 485);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1781, 'Wi-Fi Supported', 'Yes', 485);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1782, 'Bluetooth Specifications', 'Bluetooth 5.4', 485);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1783, 'Wi-Fi Features', '1 x 1', 485);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1784, 'Camera Type', 'Webcam', 486);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1785, 'Camera Resolution', '720p', 486);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1786, 'Camera Features', '720p at 30 fps HD camera', 486);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1787, 'Type of Keyboard', 'Standard Keyboard', 487);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1788, 'Included Software', 'MS Office Home & Student 2024', 488);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1789, 'Battery Technology', 'Lithium-Ion', 489);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1790, 'Number of Cells', '3', 489);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1791, 'Standard Battery Life', '41 Wh', 489);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1792, 'Fast Charging Capability', 'Yes', 490);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1793, 'Battery Charge Time', 'Up to 80% Charge in 1 Hour', 490);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1794, 'Additional Charging Features', 'ExpressCharge Support', 490);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1795, 'Body Material', 'Recycled Plastic', 491);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1796, 'Brand Color', 'Platinum Silver', 492);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1797, 'Color', 'SILVER', 492);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1798, 'Documents', '1 x Warranty Card', 493);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1799, 'Main product', '1 x Laptop U', 493);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1800, 'Accessories', 'Power Adapter', 493);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1801, 'Package Includes', '1 x Laptop U, 1 x Power Adapter, 1 x Warranty Card', 493);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1802, 'Generic Name', 'Laptop', 493);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1803, 'Warranty on Main Product', '12 Months', 494);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1804, 'Warranty Type', 'Carry-In', 494);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1805, 'Standard Warranty Includes', 'Manufacturing Defects', 494);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1806, 'Standard Warranty Excludes', 'Physical Damage', 494);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1807, 'Installation & Demo applicable', 'No', 494);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1808, 'Customer Support Number', '18005727662', 495);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1809, 'Customer Support Email', 'customersupport@croma.com', 495);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1810, 'Manufacturer/Importer/Marketer Name & Address', 'Manufacturer Name & Address: Dell International Services India Pvt Ltd,  Divyasree Greens, Kormangala Inner Ring Road, Domlur Post, Bangalore- 560071, Karnataka, India', 495);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1811, 'Country of Origin', 'India', 495);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1812, 'Country of Brand Origin', 'United States of America', 495);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1813, 'Laptop Type', 'Thin and Light', 496);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1814, 'Suitable For', 'Everyday Use  | Work  | Home', 496);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1815, 'Brand', 'Dell', 497);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1816, 'Model Series', '15', 497);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1817, 'Model Number', 'ODC1525000401RINS1', 497);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1818, 'Dimensions In CM (WxDxH)', '35.85 x 23.56 x 1.89', 498);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1819, 'Product Weight', '1.9 Kg', 498);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1820, 'Dimensions In Inches (WxDxH)', '14.11 x 9.28 x 0.74', 498);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1821, 'OS Type', 'Windows OS', 499);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1822, 'Operating System', 'Windows 11 Home', 499);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1823, 'Display Size (In Inches)', '15.6 Inches', 500);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1824, 'Display Size (In Cms)', '39.62 cm', 500);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1825, 'Display Type', 'FHD', 500);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1826, 'Screen Resolution', '1920 x 1080 pixels', 500);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1827, 'Aspect Ratio', '16:09', 500);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1828, 'Touch Screen', 'No', 500);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1829, 'Refresh Rate', '120 Hz', 500);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1830, 'Additional Screen Specifications', 'WVA, IPS, Anti Glare, 250 Nits,', 500);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1831, 'Processor Brand', 'Intel', 501);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1832, 'Processor Type', 'Core i5', 501);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1833, 'Generation', '13th Generation', 501);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1834, 'Processor Variant', '1334U', 501);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1835, 'Number Of Cores', '10-cores', 501);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1836, 'Processor Speed', '4.6 GHz', 501);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1837, 'Maximum Turbo Speed', '4.6 GHz', 501);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1838, 'Cache', '12 MB', 501);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1839, 'Type of RAM', 'DDR4', 502);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1840, 'RAM', '16GB', 502);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1841, 'RAM Configuration', '1 x 16 GB', 502);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1942, 'Wi-Fi Supported', 'Yes', 530);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1842, 'Storage Type', 'M.2 PCIe NVMe SSD', 503);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1843, 'HDD Capacity', 'No HDD', 503);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1844, 'SSD Capacity', '512GB', 503);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1845, 'GPU Brand', 'Intel', 504);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1846, 'GPU Model', 'Intel UHD Graphics', 504);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1847, 'Graphic Processor Type', 'Integrated', 504);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1848, 'Dedicated Graphics Memory', 'Shared Memory', 504);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1849, 'Speaker Capacity', '4 Watts', 505);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1850, 'Speaker Type', 'Stereo Speakers', 505);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1851, 'Audio Jack Port', '3.5mm', 505);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1852, 'Number Of USB Ports', '3', 506);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1853, 'Number Of HDMI Ports', '1', 506);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1854, 'HDMI Type', 'HDMI', 506);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1855, 'USB Types Supported', 'USB 3.2  | USB 2.0  | USB 3.2 (Type-C)', 506);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1856, 'External Card Supported', 'Yes', 506);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1857, 'Bluetooth Supported', 'Yes', 507);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1858, 'WiFi Specifications', 'Wi-Fi 6', 507);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1859, 'Wi-Fi Supported', 'Yes', 507);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1860, 'Wi-Fi Features', '2x2, 802.11ax, MU-MIMO', 507);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1861, 'Camera Type', 'Webcam', 508);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1862, 'Camera Resolution', '720p', 508);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1863, 'Camera Features', '720p at 30 fps HD RGB camera, Single integrated microphone', 508);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1864, 'Type of Keyboard', 'Backlit Keyboard', 509);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1865, 'Keyboard Configuration', 'English International Backlit Keyboard with Numeric Keypad', 509);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1866, 'Included Software', 'MS Office Home 2024, Microsoft 365 Basic, McAfee LiveSafe 1-Year (5 Device)', 510);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1867, 'Additional Features', 'Adaptive Thermals, Microsoft Teams & Window Studio Effects, Copilot', 510);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1868, 'Battery Technology', 'Lithium-Ion', 511);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1869, 'Number of Cells', '3', 511);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1870, 'Standard Battery Life', '41 WHr', 511);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1871, 'Fast Charging Capability', 'Yes', 512);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1872, 'Battery Charge Time', '80% Charge in 1 Hour', 512);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1873, 'Additional Charging Features', 'ExpressCharge Support', 512);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1874, 'Power Consumption', '65 Watts', 513);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1875, 'Body Material', 'Recycled Plastic', 514);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1876, 'Brand Color', 'Platinum Silver', 515);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1877, 'Color', 'SILVER', 515);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1878, 'Documents', '1 x Warranty Card', 516);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1879, 'Main product', '1 x Laptop U', 516);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1880, 'Accessories', 'Power Adapter', 516);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1881, 'Package Includes', '1 x Laptop U, 1 x Power Adapter, 1 x Warranty Card', 516);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1882, 'Generic Name', 'Laptop', 516);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1883, 'Warranty on Main Product', '12 Months', 517);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1884, 'Warranty Type', 'Carry-In', 517);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1885, 'Standard Warranty Includes', 'Manufacturing Defects', 517);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1886, 'Standard Warranty Excludes', 'Physical Damage', 517);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1887, 'Installation & Demo applicable', 'No', 517);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1888, 'Customer Support Number', '18005727662', 518);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1889, 'Customer Support Email', 'customersupport@croma.com', 518);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1890, 'Manufacturer/Importer/Marketer Name & Address', 'Manufacturer Name & Address: Dell International Services India Pvt Ltd,  Divyasree Greens, Kormangala Inner Ring Road, Domlur Post, Bangalore- 560071, Karnataka, India', 518);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1891, 'Country of Origin', 'India', 518);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1892, 'Country of Brand Origin', 'United States of America', 518);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1893, 'Laptop Type', '2-in-1 Laptop', 519);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1894, 'Suitable For', 'Home  | Office Use  | Everyday Use', 519);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1895, 'Brand', 'Lenovo', 520);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1896, 'Model Series', 'IdeaPad Flex 5 14ABR8', 520);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1897, 'Model Number', '82XX00G3IN', 520);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1898, 'Dimensions In CM (WxDxH)', '31.31 x 22.49 x 1.78', 521);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1899, 'Product Weight', '1.55 Kg', 521);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1900, 'Dimensions In Inches (WxDxH)', '12.33 x 8.85 x 0.70', 521);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1901, 'OS Type', 'Windows OS', 522);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1902, 'Operating System', 'Windows 11 Home', 522);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1903, 'Display Size (In Inches)', '14 Inches', 523);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1904, 'Display Size (In Cms)', '35.56 cm', 523);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1905, 'Display Type', 'WUXGA', 523);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1906, 'Screen Resolution', '1920 x 1200 pixels', 523);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1907, 'Aspect Ratio', '16:10', 523);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1908, 'Touch Screen', 'Multi-Touch', 523);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1909, 'Pen Support', 'Available', 523);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1910, 'Refresh Rate', '60 Hz', 523);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1911, 'Additional Screen Specifications', 'IPS, 300 nits, Glossy, 45% NTSC, TUV Low Blue Light, Glass', 523);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1912, 'Processor Brand', 'AMD', 524);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1913, 'Processor Type', 'Ryzen 7', 524);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1914, 'Processor Variant', '5825U', 524);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1915, 'Number Of Cores', '8-cores', 524);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1916, 'Processor Speed', '2 GHz', 524);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1917, 'Maximum Turbo Speed', '4.5 GHz', 524);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1918, 'Cache', '16 MB', 524);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1919, 'Type of RAM', 'LPDDR4X', 525);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1920, 'RAM', '16GB', 525);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1921, 'RAM Frequency', '4266 MHz', 525);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1922, 'Storage Type', 'M.2 PCIe NVMe SSD', 526);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1923, 'HDD Capacity', 'No HDD', 526);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1924, 'SSD Capacity', '512GB', 526);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1925, 'GPU Brand', 'AMD', 527);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1926, 'GPU Model', 'AMD Radeon Graphics', 527);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1927, 'Graphic Processor Type', 'Integrated', 527);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1928, 'Dedicated Graphics Memory', 'Shared Memory', 527);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1929, 'Additional Audio Features', 'High Definition (HD) Audio, Realtek ALC3287 Codec', 528);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1930, 'Speaker Capacity', '4 Watts', 528);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1931, 'Audio Technology', 'Dolby Audio', 528);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1932, 'Speaker Type', 'Stereo Speakers', 528);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1933, 'Audio Jack Port', '3.5mm - Headphone/Microphone Combo Port', 528);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1934, 'Number Of USB Ports', '3', 529);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1935, 'Number Of HDMI Ports', '1 x HDMI 1.4b', 529);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1936, 'Type of DisplayPort', 'DisplayPort', 529);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1937, 'HDMI Type', 'HDMI', 529);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1938, 'USB Types Supported', 'USB 3.2 (Type-C)  | USB 3.2', 529);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1939, 'External Card Supported', 'SD Card Reader', 529);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1940, 'Bluetooth Supported', 'Yes', 530);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1941, 'WiFi Specifications', 'Wi-Fi 6', 530);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1943, 'Bluetooth Specifications', 'Bluetooth 5.3', 530);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1944, 'Wi-Fi Features', '802.11ax 2x2', 530);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1945, 'Camera Type', 'Webcam', 531);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1946, 'Camera Resolution', '1080p', 531);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1947, 'Camera Features', 'FHD 1080p with Privacy Shutter', 531);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1948, 'Type of Keyboard', 'Backlit Keyboard', 532);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1949, 'Keyboard Configuration', 'Backlit, English', 532);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1950, 'Type of Mouse', 'Multi-Touch Touchpad', 533);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1951, 'Mouse Configuration', 'Buttonless Mylar Surface Multi-Touch Touchpad, Supports Precision Touchpad (PTP)', 533);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1952, 'Biometric Locks', 'Fingerprint', 534);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1953, 'Included Software', 'MS Office Home 2024', 535);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1954, 'Additional Features', 'Firmware TPM 2.0, Dual Array Microphone', 535);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1955, 'Battery Technology', 'Lithium-Ion', 536);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1956, 'Number of Cells', '3', 536);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1957, 'Standard Battery Life', 'MobileMark 2018@200nits: 10 Hour, Local video (1080p) Playback@150nits: 15 Hour', 536);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1958, 'Fast Charging Capability', 'Yes', 537);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1959, 'Battery Charge Time', '2 Hours Run time on 15 Min Charge', 537);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1960, 'Additional Charging Features', 'Supports Rapid Charge Boost', 537);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1961, 'Power Consumption', '65 Watts', 538);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1962, 'Voltage Rating', '100 - 240 V', 538);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1963, 'Power Pin Type', '3-Pin', 538);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1964, 'Frequency', '50 - 60 Hz', 538);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1965, 'Body Material', 'ABS Plastic  | Polycarbonate', 539);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1966, 'Brand Color', 'Arctic Grey', 540);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1967, 'Color', 'GREY', 540);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1968, 'Documents', '1 x Warranty Card', 541);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1969, 'Main product', '1 x Laptop U', 541);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1970, 'Accessories', 'Charger', 541);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1971, 'Package Includes', '1 x Laptop U, 1 x Charger, 1 x Warranty Card', 541);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1972, 'Generic Name', 'Laptop', 541);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1973, 'Warranty on Main Product', '12 Months', 542);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1974, 'Warranty Type', 'Carry-In', 542);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1975, 'Standard Warranty Includes', 'Manufacturing Defects', 542);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1976, 'Standard Warranty Excludes', 'Physical Damage', 542);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1977, 'Installation & Demo applicable', 'No', 542);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1978, 'Additional Certifications', 'TUV Rheinland Low Blue Light', 543);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1979, 'Certifications', 'ROHS Compliance  | Energy Star Certification', 543);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1980, 'Customer Support Number', '18005727662', 544);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1981, 'Customer Support Email', 'customersupport@croma.com', 544);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1982, 'Manufacturer/Importer/Marketer Name & Address', 'Manufacturer Name & Address: Lenovo India Pvt Ltd', 544);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1983, 'Country of Origin', 'India', 544);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1984, 'Country of Brand Origin', 'China', 544);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1985, 'Laptop Type', 'Laptop', 545);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1986, 'Suitable For', 'Everyday Use  | Work  | Students  | Office Use  | Entertainment', 545);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1987, 'Brand', 'Asus', 546);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1988, 'Model Series', 'Vivobook Go 14 E1404FA-EB901WS', 546);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1989, 'Model Number', '90NB0ZS2-M01HB0', 546);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1990, 'Dimensions In CM (WxDxH)', '32.55 x 21.39 x 1.79', 547);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1991, 'Product Weight', '1.21 Kg', 547);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1992, 'Dimensions In Inches (WxDxH)', '12.81 x 8.42 x 0.7', 547);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1993, 'OS Type', 'Windows OS', 548);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1994, 'Operating System', 'Windows 11 Home', 548);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1995, 'Display Size (In Inches)', '14 Inches', 549);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1996, 'Display Size (In Cms)', '35.56 cm', 549);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1997, 'Display Type', 'IPS Screen', 549);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1998, 'Screen Resolution', '1920 x 1080 pixels', 549);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (1999, 'Aspect Ratio', '16:09', 549);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2000, 'Touch Screen', 'No', 549);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2001, 'Refresh Rate', '60 Hz', 549);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2002, 'Additional Screen Specifications', '250nits Brightness, Color Gamut: 45% NTSC Color Gamut, Surface Texture of Display: Anti-glare Display, Screen-to-body Ratio: 83%, LED Backlit', 549);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2003, 'Processor Brand', 'AMD', 550);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2004, 'Processor Type', 'Ryzen 3', 550);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2005, 'Processor Variant', '7320U', 550);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2006, 'Number Of Cores', '4-cores', 550);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2007, 'Processor Speed', '2.4 GHz', 550);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2008, 'Maximum Turbo Speed', '4.1 GHz', 550);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2009, 'Cache', '6 MB', 550);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2010, 'Type of RAM', 'LPDDR5', 551);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2011, 'RAM', '8GB', 551);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2012, 'Storage Type', 'M.2 PCIe NVMe SSD', 552);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2013, 'HDD Capacity', 'No HDD', 552);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2014, 'SSD Capacity', '512GB', 552);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2015, 'GPU Brand', 'AMD', 553);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2016, 'GPU Model', 'AMD Radeon Graphics', 553);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2017, 'Graphic Processor Type', 'Integrated', 553);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2018, 'Dedicated Graphics Memory', 'Shared Memory', 553);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2019, 'Additional Audio Features', 'Built-in Array Microphone', 554);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2020, 'Audio Technology', 'SonicMaster', 554);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2021, 'Speaker Type', 'Built-in Speakers', 554);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2022, 'Audio Jack Port', '3.5mm - Headphone/Microphone Combo Port', 554);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2023, 'Aux Port Type', '3.5mm - Headphone/Microphone Combo Port', 555);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2024, 'Number Of USB Ports', '3', 555);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2025, 'Number Of HDMI Ports', '1', 555);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2026, 'HDMI Type', 'HDMI', 555);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2027, 'USB Types Supported', 'USB 2.0  | USB 3.2  | USB 3.2 (Type-C)', 555);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2028, 'Other Ports & Slots', '1 x DC-in', 555);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2029, 'Bluetooth Supported', 'Yes', 556);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2030, 'Bluetooth Features', 'Bluetooth Wireless Card', 556);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2031, 'WiFi Specifications', 'IEEE 802.11a/b/g/n/ac/ax', 556);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2032, 'Wi-Fi Supported', 'Yes', 556);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2033, 'Bluetooth Specifications', 'Bluetooth 5.3', 556);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2034, 'Wi-Fi Features', 'Wi-Fi 6E, (Triple Band) 1 x 1', 556);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2035, 'Camera Type', 'Webcam', 557);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2036, 'Camera Resolution', '720p', 557);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2037, 'Camera Features', 'HD Camera with Privacy Shutter', 557);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2038, 'Type of Keyboard', 'Backlit Chiclet Keyboard', 558);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2039, 'Keyboard Configuration', 'Ergonomic Keyboard Ensures Comfortable Typing', 558);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2040, 'Type of Mouse', 'Precision Touchpad', 559);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2041, 'Mouse Configuration', 'Fingerprint Sensor Integrated with Touchpad', 559);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2042, 'Lock', 'Fingerprint  | Password', 560);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2043, 'Included Software', 'Microsoft 365 Basic with 100GB Cloud Storage for 1 Year, MS Office Home 2024 with Lifetime Validity, MyASUS, ScreenXpert, GlideX, McAfee 1 Year', 561);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2044, 'Additional Features', 'Security: BIOS Booting User Password Protection, Trusted Platform Module (Firmware TPM), Voice Control: with Cortana Voice-recognition Support, Content for GoPro free Subscription: 3-Month GoPro Premium+ Subscription, System Diagnosis, Battery Health Charging, Fan Profile, Splendid, Function Key Lock, WiFi Smart Connect, TaskFirst, Live Update, AI Noise Canceling, Ultra-portable, Slim Design for Effortless Mobility, Durable Build withstands Everyday use and Travel', 561);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2045, 'Battery Type', 'Non-Removable', 562);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2046, 'Battery Technology', 'Lithium-Ion', 562);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2047, 'Number of Cells', '3 Cell', 562);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2048, 'Standard Battery Life', '42 Watt Hours', 562);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2049, 'Charging Pin Type', 'Round Pin', 563);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2050, 'Fast Charging Capability', 'No', 563);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2051, 'Power Consumption', '45 Watts', 564);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2052, 'Voltage Rating', 'Output: 19V DC, Input: 100 - 240 V AC', 564);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2053, 'Power Pin Type', 'AC Adapter (Round Pin)', 564);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2054, 'Frequency', '50 - 60 Hz', 564);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2055, 'Body Material', 'Plastic', 565);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2056, 'Brand Color', 'Mixed Black', 566);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2057, 'Color', 'BLACK', 566);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2058, 'Documents', '1 x User Guide, 1 x Warranty Card', 567);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2059, 'Main product', '1 x Laptop U', 567);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2060, 'Accessories', '1 x Adaptor', 567);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2061, 'Package Includes', '1 x Laptop U, 1 x Adaptor, 1 x User Guide, 1 x Warranty Card', 567);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2062, 'Generic Name', 'Laptop', 567);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2063, 'Warranty on Main Product', '12 Months', 568);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2064, 'Warranty Type', 'Carry-In', 568);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2065, 'Standard Warranty Includes', 'Manufacturing Defects', 568);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2066, 'Standard Warranty Excludes', 'Physical Damage', 568);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2067, 'Warranty on Accessories', '12 Months', 568);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2068, 'Installation & Demo applicable', 'No', 568);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2069, 'ROHS Compliance', 'Yes', 569);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2070, 'Additional Certifications', 'US MIL-STD 810H Military-grade Standard, REACH', 569);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2071, 'Certification', 'Yes', 569);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2072, 'Certifications', 'ROHS Compliance', 569);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2073, 'Customer Support Number', '18005727662', 570);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2074, 'Customer Support Email', 'customersupport@croma.com', 570);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2075, 'Manufacturer/Importer/Marketer Name & Address', 'Manufacturer Name & Address: Digitek (Chongqing) Limited B01 Sec C Airport Function Zone Lianglu Cuntan Free Trade Port Area, Yubei District Chongqing | Importer Name & Address: Asus India Private Limited, 402, Supreme Chambers, 17/18, Shah Industrial Estate, Veera Desai Road, Andheri (West), Mumbai 400053, Maharashtra, India', 570);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2076, 'Country of Origin', 'China', 570);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2077, 'Country of Brand Origin', 'Taiwan (Province of China)', 570);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2078, 'Laptop Type', 'Notebook', 571);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2079, 'Suitable For', 'Entertainment  | Everyday Use  | Gaming', 571);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2080, 'Brand', 'Dell', 572);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2081, 'Model Series', 'G15-5530', 572);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2082, 'Model Number', 'GN5530D83M6002ORB1', 572);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2083, 'Dimensions In CM (WxDxH)', '35.71 x 27.43 x 2.31', 573);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2084, 'Product Weight', '2.97 Kg', 573);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2085, 'Dimensions In Inches (WxDxH)', '14.06 x 10.80 x 0.90', 573);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2086, 'OS Type', 'Windows OS', 574);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2087, 'Operating System', 'Windows 11 Home', 574);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2088, 'Display Size (In Inches)', '15.6 Inches', 575);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2089, 'Display Size (In Cms)', '39.62 cm', 575);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2090, 'Display Type', 'LED-Backlit', 575);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2091, 'Screen Resolution', '1920 x 1080 pixels', 575);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2092, 'Aspect Ratio', '16:9', 575);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2093, 'Touch Screen', 'No', 575);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2094, 'Refresh Rate', '120 Hz', 575);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2095, 'Response Time', '3 ms', 575);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2096, 'Additional Screen Specifications', 'FHD Display', 575);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2097, 'Processor Brand', 'Intel', 576);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2098, 'Processor Type', 'Core i5', 576);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2099, 'Generation', '13th Generation', 576);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2100, 'Processor Variant', '13450HX', 576);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2101, 'Number Of Cores', '10-cores', 576);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2102, 'Processor Speed', '3.4 GHz', 576);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2103, 'Maximum Turbo Speed', '4.6', 576);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2104, 'Cache', '20', 576);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2105, 'Type of RAM', 'LPDDR5', 577);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2106, 'RAM', '16GB', 577);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2107, 'RAM Frequency', '4800 MHz', 577);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2108, 'Storage Type', 'SSD', 578);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2109, 'HDD Capacity', 'No HDD', 578);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2110, 'SSD Capacity', '512GB', 578);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2111, 'GPU Brand', 'NVIDIA', 579);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2112, 'GPU Model', 'NVIDIA GeForce RTX 3050', 579);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2113, 'Graphic Processor Type', 'Dedicated', 579);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2114, 'Dedicated Graphics Memory', '6GB', 579);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2115, 'Audio Technology', 'Dolby Vision and Dolby Atmos Technologies', 580);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2116, 'Audio Jack Port', '3.5mm - Headphone/Microphone Combo Port', 580);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2117, 'Number Of USB Ports', '3 x USB 3.2 Type C', 581);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2118, 'Number Of HDMI Ports', '1 x HDMI 2.1', 581);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2119, 'Type of DisplayPort', 'DisplayPort', 581);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2120, 'Thunderbolt Port Type', 'Thunderbolt 4', 581);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2121, 'HDMI Type', 'HDMI', 581);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2122, 'USB Types Supported', 'USB 3.2 (Type-C)', 581);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2123, 'Bluetooth Specifications', 'Bluetooth 5.3', 582);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2124, 'Camera Type', 'Webcam', 583);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2125, 'Camera Resolution', '1080p', 583);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2126, 'Camera Features', 'FHD Camera', 583);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2127, 'Type of Keyboard', '4-Zone RGB Backlit Keyboard', 584);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2128, 'Included Software', 'Microsoft Office Home and Student 2021  | McAfee (15 Month Trial)', 585);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2129, 'Battery Type', 'Non-Removable', 586);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2130, 'Battery Technology', 'Lithium-Ion', 586);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2131, 'Number of Cells', '4 Cell', 586);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2132, 'Standard Battery Life', 'Upto 5 Hours', 586);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2133, 'Fast Charging Capability', 'Yes', 587);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2134, 'Brand Color', 'Dark Shadow Gray', 588);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2135, 'Color', 'BLACK', 588);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2136, 'Documents', 'Warranty Card  | User-Manual', 589);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2137, 'Main product', '1 x Laptop U', 589);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2138, 'Accessories', 'Charging Cable  | Charging Adopter', 589);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2139, 'Package Includes', '1 x ??User Manual | 1 x Laptop U | 1 x Charger & Adapter| 1 x Warranty Card', 589);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2140, 'Generic Name', 'Laptop', 589);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2141, 'Warranty on Main Product', '12 Months', 590);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2142, 'Warranty Type', 'Onsite', 590);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2143, 'Installation & Demo', 'Not Applicable', 590);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2144, 'Installation & Demo applicable', 'No', 590);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2145, 'Customer Support Number', '18004252067', 591);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2146, 'Customer Support Email', 'Online_India@dell.com', 591);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2147, 'Manufacturer/Importer/Marketer Name & Address', 'Manufacturer Name & Address: Western Digital UK Ltd,20F No. 918, Unit B,C,D Middle Huai Hai Zhong RoadShanghai 200020', 591);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2148, 'Country of Origin', 'China', 591);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2149, 'Country of Brand Origin', 'United States of America', 591);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2150, 'Mobile Type', 'Android Smartphone', 592);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2151, 'Mobile Design', 'Touch', 592);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2152, 'Brand', 'Google', 593);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2153, 'Model Series', 'Pixel 10 Pro', 593);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2154, 'Model Number', 'GA09900-IN', 593);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2155, 'Dimensions In CM (WxDxH)', '7.20 x 0.86 x 15.28', 594);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2156, 'Product Weight', '207 g', 594);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2157, 'Dimensions In Inches (WxDxH)', '2.83 x 0.34 x 6.02', 594);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2158, 'OS Type', 'Android OS', 595);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2159, 'OS Name & Version', 'Android 16', 595);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2160, 'Processor Name', 'Tensor G5', 596);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2161, 'Additional Processor Details', 'Titan M2 Security Coprocessor', 596);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2162, 'Processor Brand', 'Google', 596);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2163, 'Number of Cores', 'Octa Core', 596);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2164, 'Internal Storage', '256GB', 597);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2165, 'Memory Card Supported', 'No', 597);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2166, 'RAM', '16GB', 597);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2167, 'Screen Type', 'LTPO OLED', 598);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2168, 'Screen Ratio', '20 : 09', 598);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2169, 'Refresh Rate', '120 Hz', 598);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2170, 'Screen Resolution', '1280 x 2856', 598);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2171, 'Screen Size in CM', '16.1 cm', 598);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2172, 'Pixel Density', '497 ppi', 598);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2173, 'Screen Size in Inches', '6.3 Inches', 598);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2174, 'Brightness', '3300 Nits', 598);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2175, 'Additional Audio Features', 'Three Microphones, Noise Suppression, Spatial Audio', 599);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2176, 'Speaker Type', 'Stereo Speakers', 599);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2177, 'Smart Sensors', 'Proximity Sensor, Ambient Light Sensor, Accelerometer, Gyrometer, Magnetometer, Barometer, Temperature Sensor', 600);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2178, 'Additional Smart Functions', 'Google Advanced AI, Pixel Screenshots, Magic Cue27, Circle to Search28, Live Translate, Call Assist, Dual-Band GNSS GPS, GLONASS, Galileo, Beidou, QZSS, NavIC', 600);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2179, 'Smart Assistance & Control', 'Gemini', 600);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2180, 'Buttons & Controls', 'Power Control  | Volume Up/Down', 601);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2181, 'Additional Physical Features', 'Sleek Design, Corning Gorilla Glass Victus', 601);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2182, 'Number of SIMs Supported', '2', 602);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2183, 'Secondary SIM Type', 'eSIM', 602);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2184, 'SIM Type', 'Nano', 602);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2185, 'Dual SIM Mode', 'Dual Stand-by', 602);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2186, 'Hybrid SIM Slot', 'No', 602);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2187, 'Cellular Technology', '5G', 603);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2188, 'Network Technology Supported', 'LTE', 603);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2189, 'Bands Supported', 'GSM/EDGE: Quad-band (850, 900, 1800, 1900 MHz), UMTS/HSPA+/HSDPA: Bands 1, 2, 4, 5, 8, LTE: Bands 1/2/3/4/5/7/8/12/13/14/17/18/19/20/21/25/26/28/29/30/32/38/39/40/41/42/48/66/71/75, 5G Sub-6: Bands 1/2/3/5/7/8/12/14/20/25/26/28/30/38/40/41/66/71/75/76/77/78/7948, NB-IoT: Bands 23/255/256, LTE: Bands 1/3/7/28', 603);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2190, 'NFC', 'Yes', 604);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2191, 'Wi-Fi Supported', 'Yes', 604);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2192, 'Bluetooth Specifications', 'Bluetooth 6.0', 604);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2193, 'Wi-Fi Specifications', 'Wi-Fi 7 (IEEE 802.11be)', 604);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2194, 'Bluetooth Supported', 'Yes', 604);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2195, 'Wi-Fi Features', '2.4 GHz, 5 GHz, 6 GHz, 2x2 MIMO', 604);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2196, 'Rear Camera Configuration', 'Triple Rear Camera', 605);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2197, 'Rear Flash', 'Yes', 605);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2198, 'Front Camera Configuration', 'Single Front Camera', 605);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2199, 'Front Flash', 'Yes', 605);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2200, 'Camera Features', '50 MP Wide, 48 MP Ultra-wide with Macro Focus, 48 MP 5x Telephoto Lens, Pro Res Zoom up to 100x, Optical Quality at 0.5x, 1x, 2x, 5x, 10x11, Pro controls, High-Res (up to 50 MP), Pro Res Zoom up to 100x, Camera Coach, Add Me, Macro Focus, Night Sight, Astrophotography, High-Res Portrait Mode (50 MP), Face Unblur, Auto Unblur, Long Exposure, Action Pan, Real Tone, Panorama, Auto Best Take, Frequent Faces, Top Shot', 605);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2201, 'Video Recording Features', 'Rear: 8K Video Recording at 24/30 FPS, 4K video Recording at 24/30/60 FPS, 1080p Video Recording at 24/30/60 FPS, Front: 4K Video Recording at 30/60 FPS', 605);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2202, 'Recording File Format', 'HEVC (H.265), AVC (H.264), AV1, VP9', 605);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2203, 'Rear Camera', '48 MP  | 48 MP  | 50 MP', 605);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2204, 'Front Camera', '42 MP', 605);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2205, 'Included Software', 'Google Apps', 606);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2206, 'Additional Features', 'Thread Networking Technology', 606);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2207, 'Battery Type', 'Non-Removable', 607);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2208, 'Battery Technology', 'Lithium', 607);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2209, 'Battery Capacity', '4870 mAh', 607);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2210, 'Standard Battery Life', '24 Hours, Up to 100 Hours with Extreme Battery Saver', 607);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2211, 'Fast Charging Capability', 'Yes', 608);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2212, 'Wireless Charging Options', 'Yes', 608);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2213, 'Power Saving Options', 'Yes', 608);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2214, 'Body Material', 'Aluminum  | Recycled Plastic  | Glass', 609);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2215, 'Resistance Type', 'Water Resistant  | Dust Resistant  | Scratch Resistant', 609);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2216, 'IP Rating', 'IP68', 609);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2217, 'Brand Color', 'Obsidian', 610);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2218, 'Color', 'BLACK', 610);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2219, 'Documents', '1 x Warranty Card', 611);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2220, 'Main product', '1 x Mobile Phone U', 611);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2221, 'Accessories', 'Charging Cable, Sim Tool', 611);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2222, 'Package Includes', '1 x Mobile Phone U, 1 x Charging Cable, 1 x Sim Tool, 1 x Warranty Card', 611);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2223, 'Generic Name', 'Mobile Phone', 611);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2224, 'Warranty on Main Product', '12 Months', 612);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2225, 'Warranty Type', 'Carry-In', 612);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2226, 'Standard Warranty Includes', 'Manufacturing Defects', 612);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2227, 'Standard Warranty Excludes', 'Physical Damage', 612);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2228, 'Installation & Demo', 'Not Applicable', 612);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2229, 'Installation & Demo applicable', 'No', 612);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2230, 'Customer Support Number', '18005727662', 613);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2231, 'Customer Support Email', 'customersupport@croma.com', 613);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2232, 'Manufacturer/Importer/Marketer Name & Address', 'Manufacturer Name & Address: Google LLC, 1600 Amphitheatre Parkway Mountain View, United States, California - 94043 | Importer Name & Address: Google Information Services. B-200 C,Indospace Industrial Park, Oragadam II Phase II 165, Venpakkam Village ,Panruti Post, Oragadam-Walajabad Road, Walajabad Taluk, Kanchipuram District, Tamil Nadu -631 604', 613);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2233, 'Country of Origin', 'United States of America', 613);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2234, 'Country of Brand Origin', 'United States of America', 613);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2235, 'Mobile Type', 'Android Smartphone', 614);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2236, 'Mobile Design', 'Touch', 614);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2237, 'Brand', 'Samsung', 615);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2238, 'Model Series', 'Galaxy S25', 615);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2239, 'Model Number', 'SM-S931BLBCINS', 615);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2240, 'Dimensions In CM (WxDxH)', '7.05 x 0.72 x 14.69', 616);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2241, 'Product Weight', '162', 616);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2242, 'Dimensions In Inches (WxDxH)', '2.78 x 0.28 x 5.78', 616);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2243, 'OS Type', 'Android OS', 617);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2244, 'OS Name & Version', 'Android 15', 617);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2245, 'User Interface', 'One UI', 617);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2246, 'Processor Name', 'Snapdragon 8 Elite', 618);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2247, 'GPU (Graphics)', 'GPU 48% Improved Graphics Performance, Adreno 830', 618);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2248, 'Additional Processor Details', 'CPU 45% Faster Processing, NPU 68% Faster AI Performance', 618);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2249, 'Processor Brand', 'Qualcomm', 618);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2250, 'CPU Specs', 'CPU Speed: 4.47GHz, 3.5GHz', 618);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2251, 'Number of Cores', 'Octa Core', 618);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2252, 'Internal Storage', '256GB', 619);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2253, 'Memory Card Supported', 'No', 619);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2254, 'OTG Support', 'Yes', 619);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2255, 'RAM', '12GB', 619);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2256, 'Screen Type', 'Dynamic AMOLED 2X', 620);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2257, 'Refresh Rate', '120 Hz', 620);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2258, 'Screen Resolution', '2340 x 1080 pixels', 620);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2259, 'Screen Size in CM', '15.64 cm', 620);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2260, 'Pixel Density', '374 ppi', 620);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2261, 'Screen Size in Inches', '6.2 Inches', 620);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2262, 'Brightness', '2600 Nits', 620);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2263, 'Additional Audio Features', 'Audio Eraser, Auto Trim', 621);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2264, 'Speaker Type', 'Stereo Speakers', 621);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2265, 'Music Playback Format Supported', 'MP3, M4A, 3GA, AAC, OGG, OGA, WAV, AMR, AWB, FLAC, MID, MIDI, XMF, MXMF, IMY, RTTTL, RTX, OTA, DFF, DSF, APE', 621);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2266, 'Audio Jack Port', 'USB Type-C Port', 621);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2267, 'Smart Sensors', 'Accelerometer, Barometer, Fingerprint Sensor, Gyro Sensor, Geomagnetic Sensor, Hall Sensor, Light Sensor, Proximity Sensor', 622);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2268, 'Additional Smart Functions', 'Advanced Al ProVisual Engine, Google Gemini, Galaxy AI', 622);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2269, 'Buttons & Controls', 'Power Control  | Volume Up/Down  | Side Button', 623);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2270, 'Additional Physical Features', 'Thinner Design, Sleek & Premium Design, Light Strong Aluminum Frame, Corning Gorilla Glass Victus 2 Display', 623);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2271, 'Fingerprint Reader Placement', 'In-Display', 623);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2272, 'Number of SIMs Supported', '2', 624);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2273, 'Secondary SIM Type', 'eSIM', 624);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2274, 'SIM Type', 'Nano  | eSIM', 624);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2275, 'Dual SIM Mode', 'Dual Stand-by', 624);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2276, 'Hybrid SIM Slot', 'No', 624);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2277, 'Cellular Technology', '5G', 625);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2278, 'Network Technology Supported', 'LTE', 625);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2279, 'Bands Supported', '5G FDD Sub6: N1(2100), N2(1900), N3(1800), N5(850), N7(2600), N8(900), N12(700), N20(800), N25(1900), N26(850), N28(700), N66(AWS-3), N71(600), 5G TDD Sub6: N38(2600), N40(2300), N41(2500), N77(3700), N78(3500) | 4G FDD LTE: B1(2100), B2(1900), B3(1800), B4(AWS), B5(850), B7(2600), B8(900), B12(700), B13(700), B17(700), B18(800), B19(800), B20(800), B25(1900), B26(850), B28(700), B66(AWS-3), 4G TDD LTE: B38(2600), B39(1900), B40(2300), B41(2500) | 3G UMTS: B1(2100), B2(1900), B4(AWS), B5(850), B8(900) | 2G GSM: GSM850, GSM900, DCS1800, PCS1900 | Infra: 2G GSM, 3G WCDMA, 4G LTE FDD, 4G LTE TDD, 5G Sub6 FDD, 5G Sub6 TDD', 625);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2280, 'NFC', 'Yes', 626);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2281, 'Wi-Fi Supported', 'Yes', 626);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2282, 'Bluetooth Specifications', 'Bluetooth 5.4', 626);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2283, 'Bluetooth Features', 'Bluetooth Hearing Aid Support: Android Audio Streaming for Hearing Aid (ASHA)', 626);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2284, 'Wi-Fi Specifications', 'Wi-Fi 7 (IEEE 802.11be)', 626);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2285, 'Bluetooth Supported', 'Yes', 626);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2286, 'Infrared', 'No', 626);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2287, 'Wi-Fi Features', '2.4GHz, 5GHz, 6GHz, EHT320, MIMO, 4096-QAM, Wi-Fi Direct', 626);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2288, 'Rear Camera Configuration', 'Triple Rear Camera', 627);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2289, 'Rear Flash', 'Yes', 627);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2290, 'Front Camera Configuration', 'Single Front Camera', 627);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2291, 'Camera Features', 'Rear Camera: Telephoto, Ultra Wide, Wide-angle, OIS, Auto Focus, F Number (Multiple): F1.8 , F2.2 , F2.4, Zoom: Optical Zoom 3x, Optical Quality Zoom 2x (Enabled by Adaptive Pixel Sensor), Digital Zoom up to 30x | Front Camera: Auto Focus, F Number: F2.4', 627);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2292, 'Video Recording Features', 'Slow Motion: 240fps @FHD, 120fps @FHD, 120fps @UHD, Video Recording Resolution: UHD 8K (7680 x 4320) @30fps', 627);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2293, 'Recording File Format', 'FHD, UHD, UHD 8K', 627);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2294, 'Rear Camera', '50 MP  | 10 MP  | 12 MP', 627);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2295, 'Front Camera', '12 MP', 627);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2296, 'Biometric Locks', 'Fingerprint', 628);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2297, 'Included Software', 'Google Apps, SmartThings Support', 629);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2298, 'Additional Features', 'Location Technology: GPS, Glonass, Beidou, Galileo, QZSS, Color Depth (Main Display): 16M, mDNIe Technology, Built-in ProScaler, On-device Protection, Knox Matrix Trust Chain Technology', 629);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2299, 'Battery Type', 'Non-Removable', 630);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2300, 'Battery Technology', 'Lithium-Ion', 630);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2301, 'Battery Capacity', '4000 mAh', 630);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2302, 'Standard Battery Life', 'Video Playback Time (Hours): Up to 29', 630);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2303, 'Charging Pin Type', 'USB Type-C', 631);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2304, 'Fast Charging Capability', 'Yes', 631);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2305, 'Body Material', 'Aluminum  | Glass', 632);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2306, 'Resistance Type', 'Water Resistant  | Dust Resistant', 632);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2307, 'IP Rating', 'IP68', 632);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2308, 'Brand Color', 'Icyblue', 633);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2309, 'Color', 'BLUE', 633);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2310, 'Documents', '1 x Warranty Card', 634);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2311, 'Main product', '1 x Mobile Phone U', 634);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2312, 'Accessories', 'USB Charging Cable, Ejector Pin', 634);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2313, 'Package Includes', '1 x Mobile Phone, 1 x USB Charging Cable, 1 x Ejector Pin, 1 x Warranty Card', 634);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2314, 'Generic Name', 'Mobile Phone', 634);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2315, 'Warranty on Main Product', '12 Months', 635);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2316, 'Warranty Type', 'Carry-In', 635);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2317, 'Standard Warranty Includes', 'Manufacturing Defects', 635);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2318, 'Standard Warranty Excludes', 'Physical Damage', 635);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2319, 'Installation & Demo', 'Not Applicable', 635);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2320, 'Warranty on Accessories', '6 Months', 635);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2321, 'Installation & Demo applicable', 'No', 635);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2322, 'Customer Support Number', '18005727662', 636);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2323, 'Customer Support Email', 'customersupport@croma.com', 636);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2324, 'Manufacturer/Importer/Marketer Name & Address', 'Manufacturer Name & Address: Samsung India Electronics Pvt. Ltd. having its Registered Office at: 6th Floor, DLF Centre, Sansad Marg, New Delhi-110001', 636);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2325, 'Country of Origin', 'India', 636);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2326, 'Country of Brand Origin', 'South Korea', 636);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2327, 'Mobile Type', 'Android Smartphone', 637);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2328, 'Mobile Design', 'Touch', 637);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2329, 'Brand', 'Samsung', 638);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2330, 'Model Series', 'Galaxy S26 Ultra', 638);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2331, 'Model Number', 'SM-S948BLBCINS', 638);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2332, 'Dimensions In CM (WxDxH)', '7.81 x 0.79 x 16.36', 639);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2333, 'Product Weight', '214 g', 639);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2334, 'Dimensions In Inches (WxDxH)', '3.07 x 0.31 x 6.44', 639);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2335, 'OS Type', 'Android OS', 640);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2336, 'OS Name & Version', 'Android 16', 640);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2337, 'User Interface', 'One UI 8.5', 640);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2338, 'Processor Name', 'Snapdragon 8 Elite Gen 5', 641);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2339, 'GPU (Graphics)', 'GPU 24 % Improved Graphics Performance', 641);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2340, 'Additional Processor Details', 'CPU 19 % Faster Processing, NPU 39 % Faster AI Performance', 641);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2341, 'Processor Brand', 'Qualcomm', 641);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2342, 'CPU Specs', 'CPU Speed: 4.74 GHz, 3.6 GHz', 641);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2343, 'Number of Cores', 'Octa Core', 641);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2344, 'Internal Storage', '512GB', 642);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2345, 'Memory Card Supported', 'No', 642);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2346, 'RAM', '12GB', 642);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2347, 'Screen Type', 'Dynamic AMOLED 2X', 643);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2348, 'Refresh Rate', '120 Hz', 643);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2349, 'Screen Resolution', '3120 x 1440 pixels', 643);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2350, 'Screen Size in CM', '17.49 cm', 643);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2351, 'Pixel Density', '1 ppi', 643);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2352, 'Screen Size in Inches', '6.88 Inches', 643);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2353, 'Additional Screen Specifications', 'Built-in Privacy Display, QHD+, 16M Colour Depth (Main Display)', 643);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2354, 'Brightness', '2600 Nits', 643);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2355, 'Screen Protection', 'Corning Gorilla Glass Victus 2', 643);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2356, 'Speaker Type', 'Stereo Speakers', 644);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2357, 'Music Playback Format Supported', 'MP3, M4A, 3GA, AAC, OGG, OGA, WAV, AMR, AWB, FLAC, MID, MIDI, XMF, MXMF, IMY, RTTTL, RTX, OTA, DFF, DSF, APE', 644);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2358, 'Audio Jack Port', '6.5mm - Headphone Port', 644);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2359, 'Smart Sensors', 'Accelerometer, Barometer, Fingerprint Sensor, Gyro Sensor, Geomagnetic Sensor, Hall Sensor, Light Sensor, Proximity Sensor', 645);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2360, 'Additional Smart Functions', 'Galaxy AI, ProVisual Engine, Customized Image Enhancer, AI Image Signal Processor (ISP), Now Nudge, Now Brief, Circle to Search with Google, Quick Share, Smart Switch, Try Galaxy App, SmartThings Support', 645);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2361, 'Smart Assistance & Control', 'Bixby Supported', 645);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2362, 'Buttons & Controls', 'Power Control  | Volume Up/Down', 646);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2363, 'Additional Physical Features', 'Ambient Island Camera Design, Slimness Design, Largest Vapor Chamber, Armor Aluminum Frame', 646);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2364, 'Fingerprint Reader Placement', 'In-Display', 646);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2365, 'Number of SIMs Supported', '2', 647);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2366, 'Secondary SIM Type', 'eSIM', 647);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2367, 'SIM Type', 'Nano  | eSIM', 647);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2368, 'Dual SIM Mode', 'Dual Stand-by', 647);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2369, 'Hybrid SIM Slot', 'No', 647);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2370, 'Cellular Technology', '5G', 648);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2371, 'Network Technology Supported', 'LTE', 648);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2372, 'Bands Supported', '5G FDD Sub6: N1(2100), N2(1900), N3(1800), N5(850), N7(2600), N8(900), N12(700), N20(800), N25(1900), N26(850), N28(700), N66(AWS-3), 5G TDD Sub6: N38(2600), N40(2300), N41(2500), N77(3700), N78(3500) | 4G FDD LTE: B1(2100), B2(1900), B3(1800), B4(AWS), B5(850), B7(2600), B8(900), B12(700), B13(700), B17(700), B18(800), B19(800), B20(800), B25(1900), B26(850), B28(700), B66(AWS-3), 4G TDD LTE: B38(2600), B39(1900), B40(2300), B41(2500) | 3G UMTS: B1(2100), B2(1900), B4(AWS), B5(850), B8(900) | 2G GSM: GSM850, GSM900, DCS1800, PCS1900 | Infra: 2G GSM, 3G WCDMA, 4G LTE FDD, 4G LTE TDD, 5G Sub6 FDD, 5G Sub6 TDD', 648);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2373, 'NFC', 'Yes', 649);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2374, 'Wi-Fi Supported', 'Yes', 649);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2375, 'Bluetooth Specifications', 'Bluetooth 6.0', 649);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2376, 'Bluetooth Features', 'Bluetooth Hearing Aid Support: Android Audio Streaming for Hearing Aid (ASHA)', 649);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2377, 'Wi-Fi Specifications', 'Wi-Fi 7 (IEEE 802.11be)', 649);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2378, 'Bluetooth Supported', 'Yes', 649);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2379, 'Wi-Fi Features', '2.4GHz, 5GHz, 6GHz, EHT320, MIMO, 4096-QAM, Wi-Fi Direct', 649);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2380, 'Navigation System', 'GLONASS  | GPS  | BeiDou  | Galileo  | QZSS', 649);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2381, 'Rear Camera Configuration', 'Quad Rear Camera', 650);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2382, 'Rear Flash', 'Yes', 650);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2383, 'Front Camera Configuration', 'Single Front Camera', 650);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2384, 'Camera Features', 'Rear Camera: 100x AI-powered Space Zoom, Super Steady''s Horizontal Lock, Telephoto, Nightography Video, Ultra Wide, Wide-angle, OIS, Auto Focus, F Number (Multiple): F1.4 , F2.9 , F1.9 , F2.4, Zoom: Optical Zoom 3x and 5x, Optical Quality Zoom 2x and 10x (Enabled by Adaptive Pixel Sensor), Digital Zoom up to 100x | Front Camera: Auto Focus, F Number: F2.2', 650);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2385, 'Video Recording Features', 'Slow Motion: 240fps at FHD, 120fps at FHD, 120fps at UHD, Video Recording Resolution: UHD 8K (7680 x 4320) at 30fps', 650);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2386, 'Rear Camera', '10 MP  | 50 MP  | 50 MP  | 200 MP', 650);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2387, 'Front Camera', '12 MP', 650);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2388, 'Lock', 'Fingerprint', 651);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2389, 'Included Software', 'Google Apps', 652);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2390, 'Additional Features', 'Knox Matrix Trust Chain Technology, mDNIe Technology, Built-in ProScaler, On-device Protection, Tailored Controls, Samsung Care+, Samsung Health, Samsung Wallet', 652);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2391, 'Battery Type', 'Non-Removable', 653);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2392, 'Battery Technology', 'Lithium-Ion', 653);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2393, 'Battery Capacity', '5000 mAh', 653);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2394, 'Standard Battery Life', 'Up to 31 Hours of Video Playback', 653);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2395, 'Charging Pin Type', 'USB Type-C', 654);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2396, 'Fast Charging Capability', 'Yes', 654);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2397, 'Wireless Charging Options', 'Yes', 654);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2398, 'Power Saving Options', 'Yes', 654);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2399, 'Battery Charge Time', 'Up to 75% in Around 30 Minutes', 654);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2400, 'Body Material', 'Aluminum', 655);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2401, 'Resistance Type', 'Water Resistant', 655);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2402, 'IP Rating', 'IP68', 655);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2403, 'Brand Color', 'Sky Blue', 656);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2404, 'Color', 'BLUE', 656);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2405, 'Documents', '1 x Manual Book, 1 x Warranty Card', 657);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2406, 'Main product', '1 x Mobile Phone U', 657);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2407, 'Accessories', '1 x S Pen, 1 x Data Cable, 1 x Ejector Pin', 657);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2408, 'Package Includes', '1 x Mobile Phone, 1 x S Pen, 1 x Data Cable, 1 x Ejector Pin, 1 x Manual Book, 1 x Warranty Card', 657);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2409, 'Generic Name', 'Mobile Phone', 657);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2410, 'Warranty on Main Product', '12 Months', 658);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2411, 'Warranty Type', 'Carry-In', 658);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2412, 'Standard Warranty Includes', 'Manufacturing Defects', 658);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2413, 'Standard Warranty Excludes', 'Physical Damage', 658);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2414, 'Installation & Demo applicable', 'No', 658);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2415, 'Customer Support Number', '18005727662', 659);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2416, 'Customer Support Email', 'customersupport@croma.com', 659);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2417, 'Manufacturer/Importer/Marketer Name & Address', 'Manufacturer Name & Address: Samsung India Electronics Pvt. Ltd. having its Registered Office at: 6th Floor, DLF Centre, Sansad Marg, New Delhi-110001', 659);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2418, 'Country of Origin', 'India', 659);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2419, 'Country of Brand Origin', 'South Korea', 659);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2420, 'Mobile Type', 'Android Smartphone', 660);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2421, 'Mobile Design', 'Touch', 660);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2422, 'Brand', 'Samsung', 661);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2423, 'Model Series', 'Galaxy S25 Ultra', 661);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2424, 'Model Number', 'SM-S938BZKBINS', 661);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2425, 'Dimensions In CM (WxDxH)', '7.76 x 0.82 x 16.28', 662);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2426, 'Product Weight', '218 g', 662);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2427, 'Dimensions In Inches (WxDxH)', '3.06 x 0.32 x 6.41', 662);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2428, 'OS Type', 'Android OS', 663);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2429, 'OS Name & Version', 'Android 15', 663);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2430, 'User Interface', 'One UI', 663);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2431, 'Processor Name', 'Snapdragon 8 Elite', 664);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2432, 'GPU (Graphics)', 'GPU 30 % Improved Graphics Performance', 664);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2433, 'Additional Processor Details', 'CPU 37 % Faster Processing, NPU 40 % Faster AI Performance', 664);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2434, 'Processor Brand', 'Qualcomm', 664);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2435, 'CPU Specs', 'CPU Speed: 4.47GHz, 3.5GHz', 664);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2436, 'Number of Cores', 'Octa Core', 664);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2437, 'Internal Storage', '256GB', 665);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2438, 'Memory Card Supported', 'No', 665);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2439, 'OTG Support', 'Yes', 665);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2440, 'RAM', '12GB', 665);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2441, 'Screen Type', 'Dynamic AMOLED 2X', 666);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2442, 'Refresh Rate', '120 Hz', 666);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2443, 'Screen Resolution', '3120 x 1440 pixels', 666);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2444, 'Screen Size in CM', '17.42 cm', 666);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2445, 'Pixel Density', '498 ppi', 666);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2446, 'Screen Size in Inches', '6.9 Inches', 666);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2447, 'Brightness', '2600 Nits', 666);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2448, 'Additional Audio Features', 'Audio Eraser', 667);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2449, 'Speaker Type', 'Stereo Speakers', 667);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2450, 'Music Playback Format Supported', 'MP3, M4A, 3GA, AAC, OGG, OGA, WAV, AMR, AWB, FLAC, MID, MIDI, XMF, MXMF, IMY, RTTTL, RTX, OTA, DFF, DSF, APE', 667);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2451, 'Audio Jack Port', 'USB Type-C Port', 667);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2452, 'Smart Sensors', 'Accelerometer, Barometer, Fingerprint Sensor, Gyro Sensor, Geomagnetic Sensor, Hall Sensor, Light Sensor, Proximity Sensor', 668);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2453, 'Additional Smart Functions', 'Advanced Al ProVisual Engine, Google Gemini, Galaxy AI', 668);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2454, 'Buttons & Controls', 'Volume Up/Down  | Power Control  | Side Button', 669);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2455, 'Additional Physical Features', 'Rounded Design, Sleek and Strong Titanium Frame & a Built-in S Pen, Corning Gorilla Glass Victus 2 Display', 669);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2456, 'Number of SIMs Supported', '2', 670);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2457, 'Secondary SIM Type', 'eSIM', 670);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2458, 'SIM Type', 'Nano  | eSIM', 670);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2459, 'Dual SIM Mode', 'Dual Stand-by', 670);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2460, 'Cellular Technology', '5G', 671);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2461, 'Network Technology Supported', 'LTE', 671);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2544, 'Smart Sensors', 'Proximity Sensor, Ambient Light Sensor, Gyroscope, Accelerometer, Infrared Remote Control, E-compass, In-display Optical Fingerprint Sensor', 691);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2605, 'Wearable Device Type', 'Smart Watch', 706);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2462, 'Bands Supported', '5G FDD Sub6: N1(2100), N2(1900), N3(1800), N5(850), N7(2600), N8(900), N12(700), N20(800), N25(1900), N26(850), N28(700), N66(AWS-3), 5G TDD Sub6: N38(2600), N40(2300), N41(2500), N77(3700), N78(3500) | 4G FDD LTE: B1(2100), B2(1900), B3(1800), B4(AWS), B5(850), B7(2600), B8(900), B12(700), B13(700), B17(700), B18(800), B19(800), B20(800), B25(1900), B26(850), B28(700), B66(AWS-3), 4G TDD LTE: B38(2600), B39(1900), B40(2300), B41(2500) | 3G UMTS: B1(2100), B2(1900), B4(AWS), B5(850), B8(900) | 2G GSM: GSM850, GSM900, DCS1800, PCS1900 | Infra: 2G GSM, 3G WCDMA, 4G LTE FDD, 4G LTE TDD, 5G Sub6 FDD, 5G Sub6 TDD', 671);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2463, 'NFC', 'Yes', 672);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2464, 'Wi-Fi Supported', 'Yes', 672);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2465, 'Bluetooth Specifications', 'Bluetooth 5.4', 672);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2466, 'Bluetooth Features', 'Bluetooth Hearing Aid Support: Android Audio Streaming for Hearing Aid (ASHA)', 672);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2467, 'Wi-Fi Specifications', 'Wi-Fi 7 (IEEE 802.11be)', 672);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2468, 'Bluetooth Supported', 'Yes', 672);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2469, 'Infrared', 'No', 672);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2470, 'Wi-Fi Features', '2.4GHz, 5GHz, 6GHz, EHT320, MIMO, 4096-QAM, Wi-Fi Direct', 672);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2471, 'Rear Camera Configuration', 'Quad Rear Camera', 673);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2472, 'Rear Flash', 'Yes', 673);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2473, 'Front Camera Configuration', 'Single Front Camera', 673);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2474, 'Camera Features', 'Rear Camera: Telephoto, Ultra Wide, Wide-angle, OIS, Auto Focus, F Number (Multiple): F1.7 , F3.4 , F1.9 , F2.4, Zoom: Optical Zoom 3x and 5x, Optical quality Zoom 2x and 10x (Enabled by Adaptive Pixel sensor), Digital Zoom up to 100x | Front Camera: Auto Focus, F Number: F2.2', 673);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2475, 'Video Recording Features', 'Slow Motion: 240fps @FHD, 120fps @FHD, 120fps @UHD, Video Recording Resolution: UHD 8K (7680 x 4320)@30fps', 673);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2476, 'Recording File Format', 'FHD, UHD, UHD 8K', 673);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2477, 'Rear Camera', '200 MP  | 50 MP  | 50 MP  | 10 MP', 673);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2478, 'Front Camera', '12 MP', 673);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2479, 'Biometric Locks', 'Fingerprint', 674);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2480, 'Included Software', 'Google Apps, SmartThings Support', 675);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2481, 'Additional Features', 'Location Technology: GPS, Glonass, Beidou, Galileo, QZSS, Color Depth (Main Display): 16M, mDNIe Technology, Built-in ProScaler, On-device Protection, Knox Matrix Trust Chain Technology, Aspect Ratio: 19.5:9', 675);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2482, 'Battery Type', 'Non-Removable', 676);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2483, 'Battery Technology', 'Lithium-Ion', 676);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2484, 'Battery Capacity', '5000 mAh', 676);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2485, 'Standard Battery Life', 'Video Playback Time (Hours): Up to 31', 676);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2486, 'Charging Pin Type', 'USB Type-C', 677);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2487, 'Fast Charging Capability', 'Yes', 677);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2488, 'Body Material', 'Toughened Glass  | Titanium', 678);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2489, 'Resistance Type', 'Dust Resistant  | Water Resistant', 678);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2490, 'IP Rating', 'IP68', 678);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2491, 'Brand Color', 'Titanium Black', 679);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2492, 'Color', 'BLACK', 679);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2493, 'Documents', '1 x Warranty Card', 680);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2494, 'Main product', '1 x Mobile Phone U', 680);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2495, 'Accessories', 'S Pen, USB Charging Cable, Ejector Pin', 680);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2496, 'Package Includes', '1 x Mobile Phone, 1 x S Pen, 1 x USB Charging Cable, 1 x Ejector Pin, 1 x Warranty Card', 680);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2497, 'Generic Name', 'Mobile Phone', 680);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2498, 'Warranty on Main Product', '12 Months', 681);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2499, 'Warranty Type', 'Carry-In', 681);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2500, 'Standard Warranty Includes', 'Manufacturing Defects', 681);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2501, 'Standard Warranty Excludes', 'Physical Damage', 681);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2502, 'Installation & Demo', 'Not Applicable', 681);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2503, 'Warranty on Accessories', '6 Months', 681);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2504, 'Installation & Demo applicable', 'No', 681);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2505, 'Customer Support Number', '18005727662', 682);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2506, 'Customer Support Email', 'customersupport@croma.com', 682);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2507, 'Manufacturer/Importer/Marketer Name & Address', 'Manufacturer Name & Address: Samsung India Electronics Pvt. Ltd. Registered Office At: 6th Floor, DLF Centre, Sansad Marg, New Delhi-110001', 682);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2508, 'Country of Origin', 'India', 682);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2509, 'Country of Brand Origin', 'South Korea', 682);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2510, 'Mobile Type', 'Android Smartphone', 683);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2511, 'Mobile Design', 'Touch', 683);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2512, 'Brand', 'OnePlus', 684);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2513, 'Model Series', 'Nord CE5', 684);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2514, 'Model Number', 'CPH2717', 684);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2515, 'Dimensions In CM (WxDxH)', '7.60 x 0.81 x 16.35', 685);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2516, 'Product Weight', '199 g', 685);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2517, 'Dimensions In Inches (WxDxH)', '2.99 x 0.32 x 6.44', 685);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2518, 'OS Type', 'Android OS', 686);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2519, 'OS Name & Version', 'Android 15', 686);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2520, 'User Interface', 'OxygenOS 15.0', 686);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2521, 'Processor Name', 'Dimensity 8350 Apex', 687);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2522, 'GPU (Graphics)', 'Arm G615 MC6', 687);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2523, 'Additional Processor Details', '79% Faster Performance', 687);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2524, 'Processor Brand', 'MediaTek', 687);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2525, 'CPU Specs', 'Arm Cortex 1xA715 at 3.35 GHZ, Arm Cortex 3xA715 at 3.2 GHZ, Arm Cortex 4xA510 at 2.2 GHZ', 687);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2526, 'Number of Cores', 'Octa Core', 687);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2527, 'Maximum Card Capacity', '1TB', 688);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2528, 'Internal Storage', '128GB', 688);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2529, 'Memory Card Supported', 'No', 688);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2530, 'OTG Support', 'Yes', 688);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2531, 'RAM', '8GB', 688);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2532, 'Screen Type', 'AMOLED', 689);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2533, 'Screen Ratio', '0.941', 689);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2534, 'Refresh Rate', '120 Hz', 689);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2535, 'Screen Resolution', '2392 x 1080 pixels', 689);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2536, 'Screen Size in CM', '17.21 cm', 689);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2537, 'Pixel Density', '394 ppi', 689);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2538, 'Screen Size in Inches', '6.77 Inches', 689);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2539, 'Brightness', '1430 Nits', 689);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2540, 'Additional Audio Features', 'Noise Cancellation Support, Single Bottom-firing Speaker, Ultra Volume Mode', 690);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2541, 'Speaker Type', 'Built-in Speakers', 690);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2542, 'Music Playback Format Supported', 'MP3, AAC, AMR, APE, OGG, FLAC, WAV, MIDI', 690);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2543, 'Audio Jack Port', 'USB Type-C Port', 690);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2545, 'Additional Smart Functions', 'AI Writer, AI Perfect Shot, AI Unblur, AI Eraser, AI Perfect Shot, AI Reflection Remover, AI Reframe, AI VoiceScribe, AI Translation, AI Call Assistant, Save Easily, Store Smartly, Search Naturally, Private Cloud Compute', 691);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2546, 'Smart Assistance & Control', 'Gemini', 691);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2547, 'Buttons & Controls', 'Power Control  | Volume Up/Down', 692);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2548, 'Additional Physical Features', 'Slim Design, Smooth Curves, Premium Colors', 692);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2549, 'Fingerprint Reader Placement', 'In-Display', 692);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2550, 'Number of SIMs Supported', '2', 693);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2551, 'Secondary SIM Type', 'Nano', 693);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2552, 'SIM Type', 'Nano', 693);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2553, 'Dual SIM Mode', 'Dual Stand-by', 693);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2554, 'Hybrid SIM Slot', 'No', 693);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2555, 'Cellular Technology', '5G', 694);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2556, 'Network Technology Supported', 'LTE', 694);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2557, 'Bands Supported', '5G NR: n1/n3/n5/n8/n28B/n38/n40/n41/n77/n78 | 4G LTE TDD: Bands 38/40/41, LTE FDD: Bands 1/3/5/8/28B | 3G WCDMA: Bands 1/5/8 | 2G GSM: 850/900/1800MHz', 694);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2558, 'Wi-Fi Supported', 'Yes', 695);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2559, 'Bluetooth Specifications', 'Bluetooth 5.4', 695);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2560, 'Bluetooth Features', 'Support SBC/AAC/aptX HD/aptX/LDAC/LHDC 5.0', 695);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2561, 'Wi-Fi Specifications', 'IEEE 802.11a/b/g/n/ac/ax', 695);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2562, 'Bluetooth Supported', 'Yes', 695);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2563, 'Infrared', 'Yes', 695);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2564, 'Wi-Fi Features', 'WiFi2.4G, WiFi5G, WiFi 6 (802.11ax), WiFi 5 (802.11ac), 802.11b/g/a/n, WLAN Display, WLAN tethering,Wi-Fi 2.4GHz 20M, Wi-Fi 2.4GHz 40M, Wi-Fi 5GHz 20M, Wi-Fi 5GHz 40M, Wi-Fi 5GHz 80M, Wi-Fi 5GHz 160M, 2x2 MIMO', 695);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2565, 'Rear Camera Configuration', 'Dual Rear Camera', 696);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2566, 'Rear Flash', 'LED Flash', 696);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2567, 'Front Camera Configuration', 'Single Front Camera', 696);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2568, 'Front Flash', 'Screen Flash', 696);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2569, 'Camera Features', 'Main Camera: Aperture: f/1.8, Sensor Size: 1/1.95", Sensor: Sony LYT-600, Focal Length: 26 mm Equivalent, FOV: 79°, Focus Mode: Contrast Detection Autofocus, Phase Detection Autofocus, Pixel Size: 0.8 Micron, EIS Support, OIS Support, Ultra-wide Camera: Fixed Focus, Aperture: f/2.2, Sensor Size: 1/4", Focal Length: 16 mm Equivalent, Sensor: OmniVision OV08D10, FOV: 112°, Pixel Size: 1.12 Microns, Zoom: 0.6x-20x Digital Zoom for Photos: 0.6x-10x Digital Zoom for Video, Rear Camera Features: Photo, Video, Portrait, Night, PRO, Panorama, SLO-MO, Dual-view video, Time-lapse, Hi-Res Scan, Tilt-Shift | Front Camera: Aperture: f/2.4, Fixed Focus, Sensor: Sony IMX480, Focal Length: 23 mm Equivalent, Pixel Size: 1.0 Micron, EIS Support, Front Camera Features: Face Unlock, Screen Flash, Night Mode, Portrait Mode, Pano, Time-lapse, Retouching, Filters', 696);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2570, 'Video Recording Features', 'Rear Camera Video: EIS/OIS Video: 4K 60fps, 4K 30fps, 1080P 60fps, 1080P 30fps, 720P 30fps, SLO-MO: 720p 960fps, 720P 240fps, 1080P 480fps, 1080P 120fps, TIME-LAPSE: 1080P 30fps | Front Camera Video: 1080p Video at 60/30 fps, 720p Video at 30 fps', 696);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2571, 'Recording File Format', 'MP4', 696);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2572, 'Rear Camera', '8 MP  | 50 MP', 696);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2573, 'Front Camera', '16 MP', 696);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2574, 'Biometric Locks', 'Facial  | Fingerprint', 697);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2575, 'Included Software', 'Google Apps', 698);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2576, 'Additional Features', 'Display Features: Aspect Ratio: 19.9:9, HBM: 1300 Nits, Typical Brightness: 800 Nits, Touch Response Rate: Up to 300Hz (OTA Support), Default 120Hz, Support sRGB, Display P3, 10-bit Color Depth, HDR10+, Manual Brightness, Auto Brightness, Bed Time Mode, Dark Mode, Screen Colour Mode, Screen Colour Temperature, Eye Comfort / Night Mode | Connectivity: LTE/LTE-A: 4x4 MIMO, Band1 & Band40 4x4 MIMO, Other Bands: 2x2 MIMO, Depending on Carrier Support, Positioning: Satellite Positioning: Single Band: Navic, GPS, GLONASS, BDS, Galileo, QZSS, Other Positioning: Supports A-GNSS Assisted Positioning, WLAN Positioning, Cellular Network Positioning, Video Supported Formats: Playback: MP4, 3GP, MKV, MOV, AVI, FLV, HEVC, AVC, VP9, VP8, AV1, Image Supported Formats: Output: JPEG, Playback: JPEG, BMP, PNG, DNG, HEIF, AVIF, WEBP, HyperBoost Game Engine, Championship Mode, Optimal Performance, With Aqua Touch, Flexible Resizing, Screencap for Split-screen, Drag-and-drop Sharing, Floating-windows Refreshed', 698);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2577, 'Battery Type', 'Non-Removable', 699);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2578, 'Battery Technology', 'Li-Ion Polymer', 699);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2579, 'Battery Capacity', '7100 mAh', 699);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2580, 'Standard Battery Life', 'On a Full Charge: 27 Plus Hours of YouTube, 9 Plus Hours of AAA Gaming, 10-minute Charge Gives: 6 Plus Hours of YouTube, 2 Plus Hours of Gaming', 699);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2581, 'Charging Pin Type', 'USB Type-C', 700);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2582, 'Fast Charging Capability', 'Yes', 700);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2583, 'Additional Charging Features', '80W SUPERVOOC', 700);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2584, 'Brand Color', 'Black Infinity', 701);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2585, 'Color', 'BLACK', 701);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2586, 'Documents', '1 x Quick Start Guide, 1 x Warranty Card', 702);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2587, 'Main product', '1 x Mobile Phone U', 702);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2588, 'Accessories', 'Power Adapter, Type-A to C Cable, Protective Case, Screen Protector (Pre-applied), SIM Tray Ejector', 702);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2589, 'Package Includes', '1 x Mobile Phone U, 1 x Power Adapter, 1 x Type-A to C Cable, 1 x Protective Case, 1 x Screen Protector (Pre-applied), 1 x SIM Tray Ejector, 1 x Quick Guide, 1 x Warranty Card', 702);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2590, 'Generic Name', 'Mobile Phone', 702);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2591, 'Warranty on Main Product', '12 Months', 703);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2592, 'Additional Warranties', 'Lifetime Display Warranty', 703);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2593, 'Warranty Type', 'Carry-In', 703);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2594, 'Standard Warranty Includes', 'Manufacturing Defects', 703);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2595, 'Standard Warranty Excludes', 'Physical Damage', 703);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2596, 'Installation & Demo', 'Not Applicable', 703);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2597, 'Installation & Demo applicable', 'No', 703);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2598, 'Additional Certifications', 'TUV SUD 72-month Fluency Rating A, Netflix HD & HDR Certified, Amazon Prime Video HD & HDR Certified', 704);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2599, 'Certification', 'Yes', 704);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2600, 'Customer Support Number', '18005727662', 705);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2601, 'Customer Support Email', 'customersupport@croma.com', 705);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2602, 'Manufacturer/Importer/Marketer Name & Address', 'Manufacturer Name & Address: Oppo Mobiles India Private Limited With Its Registered Address At Plot No.1, Sector Ecotech-Vii, Greater Noida, Uttar Pradesh-201306, India', 705);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2603, 'Country of Origin', 'India', 705);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2604, 'Country of Brand Origin', 'China', 705);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2606, 'Compatible Devices', 'Smartphones', 706);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2607, 'Ideal For', 'Unisex', 706);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2608, 'Suitable For', 'Sports  | Outdoor  | Fitness  | GPS Tracker  | Indoor', 706);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2609, 'Features', 'Always-On Display  | Heart Rate  | Sleep Monitor  | Altimeter  | GPS Tracking  | ECG Monitor  | SPO2  | Water Resistant', 706);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2610, 'Cellular Connectivity', 'No', 706);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2611, 'Connectivity Type', 'Bluetooth + WI-FI', 706);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2612, 'GPS Connection Type', 'GPS  | QZSS  | Glonass  | Galileo  | BeiDou', 706);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2613, 'Brand', 'Google', 707);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2614, 'Model Series', 'Pixel Watch 4', 707);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2615, 'Model Number', 'GA09962US', 707);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2616, 'Dimensions In CM (WxDxH)', '4.50 x 4.50 x 1.23', 708);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2617, 'Product Weight', '36.7 g', 708);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2618, 'Dimensions In Inches (WxDxH)', '1.77 x 1.77 x 0.48', 708);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2619, 'Basic Features', 'Date & Time', 709);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2620, 'Health Tracker', 'Heart Rate  | Exercise Tracker  | SPO2  | ECG Monitor  | Sleep Monitor', 709);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2621, 'Activity Tracking Features', '50+ Exercises Tracking, Health & Fitness Tracking, Powerful Workout Tracking, Comprehensive Health Tracking', 709);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2622, 'Smart Assistance & Control', 'Other Smart Assistant Supported  | Gemini', 709);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2623, 'Compatible OS', 'Android OS', 709);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2624, 'Sensors', 'Compass, Altimeter, Red And Infrared Sensors For Oxygen Saturation (SpO2) Monitoring, Multipurpose Electrical Sensors Compatible With ECG App, Multi-Path Optical Heart Rate Sensor, 3-Axis Accelerometer, Gyroscope, Ambient Light Sensor, Electrical Sensor To Measure Skin Conductance (cEDA) For Body Response Tracking, Far Field Skin Temperature Sensor, Barometer, Magnetometer', 709);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2625, 'Additional Features/Functions', 'Connectivity: Ultra Wideband, Gemini AI Assistant, Personalised Fitness Insights', 709);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2626, 'Dial Shape', 'Curved', 710);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2627, 'Dial Color', 'Matte Black', 710);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2628, 'On-Device Control Type', 'Touch Controls  | Buttons  | Scroll Wheel', 710);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2629, 'Band Make & Type', 'Active Band', 710);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2630, 'Band Color', 'Obsidian', 710);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2631, 'Band Replaceable', 'Yes', 710);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2632, 'Band Fits Size', 'Small Fits Wrists 150 - 185 mm Around, Large Fits Wrists 165 - 215 mm Around', 710);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2633, 'Glass Type', 'Custom 3D Corning Gorilla Glass 5', 710);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2634, 'Additional Body Features', 'Soft-touch Coating Band, Interaction: Side Button, Haptic Crown, Gen 3 Premium Haptics', 710);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2635, 'Band Material', 'Fluoroelastomer', 710);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2636, 'Microphone Type', 'Built-in Mic', 711);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2637, 'Built-in Mic', 'Yes', 711);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2638, 'Microphone Availability', 'Yes', 711);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2639, 'Brightness', '3000 Nits', 712);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2640, 'Touch Type', 'Multi-Touch', 712);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2641, 'Size', '45mm', 712);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2642, 'Additional Screen Specifications', '320 ppi, DCI-P3 Colour, Up to 3000 Nits (Peak Brightness), 1 Nit Minimum Brightness (AOD), Responsive Display (160 Hz)', 712);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2643, 'Display Type', 'AMOLED', 712);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2644, 'OS Type', 'Wear OS 6.0', 713);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2645, 'Processor Name', 'Qualcomm Snapdragon W5 Gen 2, Cortex-M55 Co-processor', 714);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2646, 'RAM', '2 GB', 715);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2647, 'Internal Storage', '32 GB', 715);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2648, 'Memory Card Type', 'SD Card', 715);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2649, 'Speaker Availability', 'Built-in Speakers', 716);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2650, 'Wi-Fi Supported', 'Yes', 717);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2651, 'Wi-Fi Specifications', 'IEEE 802.11a/b/g/n/ac/ax', 717);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2652, 'Wi-Fi Features', '2.4GHz, 5GHz', 717);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2653, 'Bluetooth Supported', 'Yes', 717);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2654, 'Bluetooth Specifications', 'Bluetooth v6.0', 717);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2655, 'NFC', 'Yes', 717);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2656, 'Always-On Display', 'Yes', 718);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2657, 'Battery Technology', 'Lithium-Ion', 719);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2658, 'Battery Type', 'Non-Removable', 719);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2659, 'Battery Capacity', '455 mAh', 719);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2660, 'Standard Battery Life', 'Up to 40 Hours with Always-on Display, Up to 72 Hours with Battery Saver Mode', 719);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2661, 'Charging Pin Type', 'Charging Dock', 720);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2662, 'Fast Charging Capability', 'Yes', 720);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2663, 'Battery Charge Time', 'About 15 Minutes to 50%, About 30 Minutes to 80%, About 60 Minutes to 100%', 720);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2664, 'Additional Charging Features', 'Charging Speed Using Quick Charge Dock', 720);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2665, 'Body Material', 'Aluminum', 721);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2666, 'Resistance Type', 'Water Resistant', 721);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2667, 'IP Rating', 'IP68', 721);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2668, 'Resistance Features', '5 ATM Durability & Water Resistance', 721);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2669, 'Brand Color', 'Matte Black', 722);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2670, 'Color', 'BLACK', 722);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2671, 'Documents', '1 x Quick Start Guide, 1 x Warranty Card', 723);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2672, 'Main product', '1 x Wearable Smart Device U', 723);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2673, 'Accessories', 'Active Band (Small & Large Bands), Quick Charge Dock', 723);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2674, 'Package Includes', '1 x Smartwatch, 1 x Active Band (Small & Large Bands), 1 x Quick Charge Dock, 1 x Quick Start Guide, 1 x Warranty Card', 723);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2675, 'Generic Name', 'Wearable Device', 723);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2676, 'Warranty on Main Product', '12 Months', 724);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2677, 'Warranty Type', 'Carry-In', 724);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2678, 'Standard Warranty Includes', 'Manufacturing Defects', 724);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2679, 'Standard Warranty Excludes', 'Physical Damage', 724);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2680, 'Installation & Demo applicable', 'No', 724);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2681, 'Customer Support Number', '18005727662', 725);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2682, 'Customer Support Email', 'customersupport@croma.com', 725);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2683, 'Manufacturer/Importer/Marketer Name & Address', 'Manufacturer Name & Address: Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA, 94043, United States of America | Importer Name & Address: Google Information Services India Private Limited — Unit No. 204, 2nd Floor, Signature Tower-II, Tower A, Sector-15, Part-II, Village Silokhera, Gurgaon, Haryana 122001, India', 725);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2684, 'Country of Origin', 'United States of America', 725);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2685, 'Country of Brand Origin', 'United States of America', 725);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2862, 'Console Category', 'Playstation', 786);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2863, 'Console Type', 'Standalone Console', 786);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2864, 'Console Functions', 'Gaming  | Audio Player', 786);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2865, '4K Support', 'Yes', 786);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2866, 'Game Media', 'Download', 786);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2867, 'Special Features', 'Compatible with VR Headsets', 786);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2868, 'Brand', 'Sony', 787);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2869, 'Model Series', 'PlayStation 5', 787);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2870, 'Model Number', 'CFI-2008B01X', 787);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2871, 'Dimensions In CM (WxDxH)', '21.60 x 8.00 x 35.80', 788);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2872, 'Product Weight', '3.28 Kg', 788);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2873, 'Dimensions In Inches (WxDxH)', '8.50 x 3.15 x 14.09', 788);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2874, 'RAM', '1 GB', 789);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2875, 'HDD Capacity', 'No HDD', 790);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2876, 'Storage Capacity', '1 TB', 790);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2877, 'Type of Storage', 'M.2 SSD', 790);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2878, 'Speaker Type', 'Built-in Speakers', 791);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2879, 'Audio Technology', '3D Audio Technology', 791);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2880, 'Number Of USB Ports', '2 x USB Type A, 2 x Type-C', 792);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2881, 'Number Of HDMI Ports', '1', 792);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2882, 'HDMI Type', 'HDMI (ARC) Input & Output', 792);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2883, 'Ethernet Supported', 'Yes', 792);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2884, 'USB Types Supported', 'Micro USB (Type-A)', 792);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2885, 'Wi-Fi Supported', 'Yes', 793);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2886, 'WiFi Specifications', 'Not Applicable', 793);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2887, 'Bluetooth Supported', 'Yes', 793);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2888, 'Bluetooth Specifications', 'Bluetooth 5.1', 793);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2889, 'Controller Type', 'Wireless', 794);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2890, 'On-Device Controls', 'Power Button, Disc Eject Button', 794);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2891, 'Additional Features', 'The PS5 Digital Edition Unleashes New Gaming Possibilities That You Never Anticipated, Experience Lightning Fast Loading with an Ultra-high Speed SSD, Deeper Immersion with Support for Haptic Feedback, Adaptive Triggers, PS5 Digital Edition is an All-digital Version of The PS5 Console with No Disc Drive, Lightning Speed: Harness The Power of a Custom CPU, GPU & SSD with Integrated I/O that Rewrite the Rules of what a PlayStation Console can do, Stunning Games: Marvel at Incredible Graphics and Experience New PS5, Play a Back Catalog of Supported PS4 Games, Breathtaking Immersion, See Vibrant Colours', 795);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2892, 'Fast Charging Capability', 'No', 796);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2893, 'Body Material', 'ABS Plastic', 797);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2894, 'Brand Color', 'White', 798);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2895, 'Color', 'WHITE', 798);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2896, 'Documents', '1 x Warranty Card', 799);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2897, 'Main product', 'GamingConsole', 799);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2898, 'Accessories', 'Digital Edition Slim, DualSense Wireless Controller', 799);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2899, 'Package Includes', '1 x Gaming Console, 1 x Digital Edition Slim, 1 x DualSense Wireless Controller, 1 x Warranty Card', 799);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2900, 'Generic Name', 'Gaming Console', 799);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2901, 'Warranty on Main Product', '12 Months', 800);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2902, 'Warranty Type', 'Carry-In', 800);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2903, 'Standard Warranty Includes', 'Manufacturing Defects', 800);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2904, 'Standard Warranty Excludes', 'Physical Damage', 800);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2905, 'Warranty on Accessories', '12 Months', 800);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2906, 'Installation & Demo applicable', 'No', 800);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2907, 'Customer Support Number', '18005727662', 801);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2908, 'Customer Support Email', 'customersupport@croma.com', 801);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2909, 'Manufacturer/Importer/Marketer Name & Address', 'Manufacturer Name & Address: Made in China by Sony Computer Entertainment Inc., 1-7-1 Konan Minato-ku Tokyo, 108-0075 Japan | Importer Name & Address: Sony India Pvt. Ltd., A-18, Mohan Co-operative Industrial Estate, Mathura Road, New Delhi-44', 801);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2910, 'Country of Origin', 'China', 801);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2911, 'Country of Brand Origin', 'Japan', 801);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2912, 'Compatible Model Series/Model Number', 'PlayStation 5 Console, Windows PC, Mac Computers, Mobile Devices', 802);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2913, 'Mouse Pad Type', 'Speed Surface Mouse Pad', 802);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2914, 'Product Type', 'Controller', 802);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2915, 'Suitable For', 'Gaming  | Everyday Use', 802);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2916, 'Brand', 'Sony', 803);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2917, 'Model Series', 'DualSense', 803);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2918, 'Model Number', 'CFI-ZCT1W08X', 803);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2919, 'Dimensions In CM (WxDxH)', '18.80 x 18.80 x 6.90', 804);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2920, 'Product Weight', '280 g', 804);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2921, 'Dimensions In Inches (WxDxH)', '7.40 x 7.40 x 2.72', 804);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2922, 'Backlighting', 'No Backlit', 805);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2923, 'Adjustable DPI Resolution', 'No', 806);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2924, 'No. of Microphones', '1', 807);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2925, 'Microphone Type', 'Built-in Mic', 807);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2926, 'Built-in Mic', 'Yes', 807);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2927, 'Microphone Availability', 'Yes', 807);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2928, 'Sensor Specifications', 'Integrated Motion Sensor', 808);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2929, 'Non-Slip Base', 'No', 808);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2930, 'Chroma RGB', 'No', 808);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2931, 'Operating Range', '5 Meters', 808);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2932, 'OS Supported', 'Android OS and iOS', 808);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2933, 'On-Device Controls Type', 'Buttons', 809);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2934, 'On-Device Controls', 'Adaptive Triggers, Dedicated Mute Button', 809);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2935, 'USB Types Supported', 'USB (Type-C)', 810);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2936, 'Number of USB Ports', '1', 810);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2937, 'Aux Port Type', '3.5mm', 810);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2938, 'Number of Aux Ports', '1', 810);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2939, 'Bluetooth Supported', 'Yes', 811);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2940, 'Battery Technology', 'Lithium-Ion', 812);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2941, 'Charging Pin Type', 'USB Type-C', 813);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2942, 'Fast Charging Capability', 'No', 813);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2943, 'Brand Color', 'Silver', 814);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2944, 'Color', 'SILVER', 814);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2945, 'Documents', '1 x User Manual, 1 x Warranty Card', 815);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2946, 'Main product', '1  U Controller', 815);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2947, 'Package Includes', '1 x Controller, 1 x User Manual, 1 x Warranty Card', 815);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2948, 'Generic Name', 'Controller', 815);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2949, 'Warranty on Main Product', '12 Months', 816);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2950, 'Warranty Type', 'Carry-In', 816);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2951, 'Standard Warranty Includes', 'Manufacturing Defects', 816);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2952, 'Standard Warranty Excludes', 'Physical Damage', 816);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2953, 'Installation & Demo applicable', 'No', 816);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2954, 'Customer Support Number', '18005727662', 817);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2955, 'Customer Support Email', 'customersupport@croma.com', 817);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2956, 'Manufacturer/Importer/Marketer Name & Address', 'Importer Name & Address: Sony India Pvt. Ltd., A-18, Mohan Co-operative Industrial Estate, Mathura Road, New Delhi-44', 817);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2957, 'Country of Origin', 'China', 817);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2958, 'Country of Brand Origin', 'Japan', 817);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2959, 'Compatible Model Series/Model Number', 'PS5', 818);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2960, 'Mouse Pad Type', 'Trackpad Surface Mouse Pad', 818);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2961, 'Product Type', 'Controller', 818);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2962, 'Suitable For', 'Gaming', 818);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2963, 'Brand', 'Sony', 819);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2964, 'Model Series', 'DualSense', 819);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2965, 'Model Number', 'CFI-ZCT1W09X', 819);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2966, 'Dimensions In CM (WxDxH)', '16.00 x 10.60 x 6.60', 820);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2967, 'Product Weight', '280 g', 820);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2968, 'Dimensions In Inches (WxDxH)', '6.30 x 4.17 x 2.60', 820);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2969, 'Backlighting', 'No Backlit', 821);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2970, 'Speaker Type', 'Integrated Speaker', 822);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2971, 'Additional Sound Features', 'Higher-fidelity Sound', 822);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2972, 'Microphone Type', 'Built-in Mic', 823);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2973, 'Built-in Mic', 'Yes', 823);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2974, 'Microphone Availability', 'Yes', 823);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2975, 'Sensor Specifications', 'Motion Sensor, Built-in Accelerometer & Gyroscope', 824);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2976, 'Non-Slip Base', 'No', 824);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2977, 'Chroma RGB', 'No', 824);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2978, 'Interface', 'Wireless Controller', 824);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2979, 'OS Supported', 'Windows, Mac, Android, iOS', 824);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2980, 'Additional Features', 'Haptic Feedback, Adaptive Triggers, Create Button, Signature Comfort, UALSHOCK, Multi-device Connectivity', 824);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2981, 'Connector Type', 'USB Type-C', 824);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2982, 'Operating Range', '9 Meters', 824);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2983, 'Body Design', 'Two-tone Design That Combines an Iconic', 825);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2984, 'On-Device Controls Type', 'Buttons', 825);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2985, 'On-Device Controls', 'Directional Buttons, (Create) Button, Touch Pad Button, (Options) Button, Action Buttons, 1 x Right Stick/R3 Button, PS Button, Mute Button, Left Stick/L3 Button', 825);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2986, 'Other Body Features', 'Dedicated Mute Button, Integrated Motion Sensor', 825);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2987, 'Aux Port Type', '3.5mm - Headphone Port', 826);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2988, 'Bluetooth Supported', 'Yes', 827);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2989, 'Standard Battery Life', '6 to 12 Hours Depending on Usage', 828);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2990, 'Charging Pin Type', 'USB Type-C', 829);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2991, 'Fast Charging Capability', 'No', 829);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2992, 'Body Material', 'ABS Plastic', 830);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2993, 'Brand Color', 'Metallic Blue', 831);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2994, 'Color', 'BLUE', 831);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2995, 'Documents', '1 x Warranty Card', 832);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2996, 'Main product', '1  U Controller', 832);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2997, 'Package Includes', '1 x Wireless Controller, 1 x Warranty Card', 832);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2998, 'Generic Name', 'Gaming Accessory', 832);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (2999, 'Warranty on Main Product', '12 Months', 833);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3000, 'Warranty Type', 'Carry-In', 833);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3001, 'Standard Warranty Includes', 'Manufacturing Defects', 833);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3002, 'Standard Warranty Excludes', 'Physical Damage', 833);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3003, 'Installation & Demo', 'Not Applicable', 833);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3004, 'Installation & Demo applicable', 'No', 833);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3005, 'Customer Support Number', '18005727662', 834);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3006, 'Customer Support Email', 'customersupport@croma.com', 834);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3007, 'Manufacturer/Importer/Marketer Name & Address', 'Manufacturer Name & Address: Made in China by Sony Interactive Entertainment Europe 1-7-1 Konan Minato-ku Tokyo, 108-0075 Japan, Sony India Pvt. Ltd.', 834);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3008, 'Country of Origin', 'China', 834);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3009, 'Country of Brand Origin', 'Japan', 834);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3010, 'Product Type', 'Controller', 835);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3011, 'Compatible Model Series/Model Number', 'PS5', 835);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3012, 'Brand', 'Sony', 836);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3013, 'Model Series', '1000041319', 836);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3014, 'Model Number', '1000041319', 836);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3015, 'Dimensions In CM (WxDxH)', '33.70 x 15.00 x 9.50', 837);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3016, 'Product Weight', '540', 837);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3017, 'Dimensions In Inches (WxDxH)', '13.27 x 5.91 x 3.74', 837);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3018, 'Adjustable DPI Resolution', 'Yes', 838);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3019, 'No. of Buttons', '16', 838);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3020, 'Additional Features', 'Brightly Lit and Gorgeous Full HD screen, Play Your Game Collection, Powered on Fully or in Rest Mode, Games that Must be Streamed on PS5 Using a PS Plus Premium Membership are Not Compatible.', 839);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3021, 'Other Body Features', 'Put Your PS5 in the Palm of Your Hand', 840);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3022, 'Additional Smart Features', 'Experience Breathtaking Immersion with DualSense Wireless Controller Features, DUALSHOCK 4, DualSense, or DualSense Edge wireless Controller,', 841);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3023, 'Resolution', '1080p', 842);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3024, 'Additional Screen Specifications', '60fps', 842);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3025, 'Screen Size in CM', '20.32 cm', 842);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3026, 'Screen Size in Inches', '8 Inches', 842);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3027, 'Display', 'LCD', 842);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3028, 'Wi-Fi Features', 'PS5 Console must be Connected to a Broadband Internet Connection, PlayStation Portal Remote Player Requires BroadBand Internet Wi-Fi with at Least 5Mbps for Use', 843);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3029, 'Battery Technology', 'Lithium-Ion', 844);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3030, 'Battery Type', 'Removable', 844);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3031, 'Standard Battery Life', 'NA', 844);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3032, 'Brand Color', 'White', 845);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3033, 'Color', 'WHITE', 845);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3034, 'Documents', '1 x Warranty Card, 1 x User Manual', 846);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3035, 'Main product', '1  U Controller', 846);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3036, 'Accessories', '1 x Batteries', 846);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3037, 'Package Includes', '1 x Controller, 1 x Batteries', 846);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3038, 'Generic Name', 'Gaming Accessory', 846);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3039, 'Warranty on Main Product', '12 Months', 847);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3040, 'Warranty Type', 'Carry-In', 847);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3041, 'Installation & Demo applicable', 'No', 847);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3042, 'Customer Support Number', '18005727662', 848);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3043, 'Customer Support Email', 'customersupport@croma.com', 848);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3044, 'Manufacturer/Importer/Marketer Name & Address', 'Imporer Name  Address:Made in China by Sony Interactive Entertainment Europe 1-7-1 Konan Minato-ku Tokyo, 108-0075 Japan, Sony India Pvt. Ltd.', 848);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3045, 'Country of Origin', 'China', 848);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3046, 'Country of Brand Origin', 'Japan', 848);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3047, 'Console Category', 'Other', 849);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3048, 'Console Type', 'TV Console', 849);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3049, 'Console Functions', 'Gaming', 849);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3050, '4K Support', 'Yes', 849);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3051, 'Game Media', 'Built-in', 849);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3052, 'Brand', 'Amkette', 850);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3053, 'Model Series', 'EvoFox', 850);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3054, 'Model Number', 'EvoFox', 850);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3055, 'Dimensions In Inches (WxDxH)', '8.26 x 5.90 x 2.83', 851);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3056, 'Processor Name', 'Cortex A55', 852);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3057, 'Number of Cores', '4', 852);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3058, 'Graphic Processor Name', 'ARM Mali G31', 853);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3059, 'GPU Specifications', '3D Graphics Processor', 853);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3060, 'Type of RAM', 'DDR3', 854);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3061, 'RAM', '4', 854);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3062, 'Additional Memory Specifications', '32 GB Extendable up to 128GB via Mirco SD Card', 854);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3063, 'HDD Capacity', 'No HDD', 855);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3064, 'Storage Capacity', '32GB', 855);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3065, 'Type of Storage', 'eMMC', 855);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3066, 'Expandable Upto', 'Storage expandable via MicroSD Card', 855);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3067, 'Audio Technology', 'Dolby/DTS Passthru Over HDMI', 856);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3068, 'Aux Port Type', '3.5mm', 856);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3069, 'Additional Smart Features', 'Supports Gamepad and Webcam', 857);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3070, 'Refresh Rate', '0 Hz', 858);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3071, 'USB Types Supported', 'USB 3.0  | USB 2.0', 859);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3072, 'Number Of USB Ports', '1 x USB 3.0  | 1 x USB 2.0', 859);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3073, 'HDMI Type', 'HDMI', 859);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3074, 'Number Of HDMI Ports', '1 x HDMI 2.1', 859);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3075, 'External Card Supported', '1 x Micro SD Card Supported', 859);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3076, 'Ethernet Supported', 'Yes', 859);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3077, 'Ethernet Features', '1 x RJ45', 859);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3078, 'Wi-Fi Supported', 'Yes', 860);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3079, 'WiFi Specifications', 'IEEE802-11ac', 860);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3080, 'Wi-Fi Features', 'Dual Band Wi-Fi', 860);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3081, 'Bluetooth Supported', 'Yes', 860);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3082, 'Bluetooth Specifications', 'Bluetooth 5.0', 860);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3083, 'Controller Type', 'Wireless', 861);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3084, 'Included Game', 'Preloaded Android TV Games, Included Mobile App Store, Asphalt 8, Badland, Beach Buggy Racing, Bomb Hunters, BombSquad, Brick Breaker Pro, Commute, CrossyRoad', 862);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3085, 'Additional Features', 'Android TV Google Play Store, Voice Enabled 6 Axis Air Remote', 862);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3086, 'Battery Technology', 'AA', 863);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3087, 'Fast Charging Capability', 'No', 864);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3088, 'Voltage Rating', '5V', 865);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3089, 'Brand Color', 'BLACK[BLACK-AT-SG-ProductAesthetics-ColorFamily]', 866);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3090, 'Color', 'GREY', 866);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3091, 'Generic Name', 'Gaming Console', 867);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3092, 'Warranty on Main Product', '12 Months', 868);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3093, 'Warranty Type', 'Carry-In', 868);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3094, 'Standard Warranty Includes', 'Manufacturing Defects', 868);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3095, 'Standard Warranty Excludes', 'Physical Damage', 868);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3096, 'Installation & Demo', 'Not Applicable', 868);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3097, 'Installation & Demo applicable', 'No', 868);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3098, 'Customer Support Number', '18005727662', 869);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3099, 'Customer Support Email', 'customersupport@croma.com', 869);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3100, 'Manufacturer/Importer/Marketer Name & Address', 'Importer Name & Address: Allied Electronics & Magnetics Pvt Ltd C-64/4| Okhla Industrial Area Phase 2| Delhi - 110020', 869);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3101, 'Country of Origin', 'China', 869);
INSERT INTO public.products_specificationitem (id, name, value, group_id) VALUES (3102, 'Country of Brand Origin', 'India', 869);


--
-- Data for Name: products_variantattributevalue; Type: TABLE DATA; Schema: public; Owner: ecommerce_admin
--

INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('f5d3d712-8161-49a6-9644-8a060695a466', '2026-03-14 10:25:49.428995+05:30', '2026-03-14 10:25:49.429021+05:30', '16GB', 'be3e49bc-cd2b-42d0-97ce-24be9193d457', 'f5877b0e-262a-45cd-b57b-4c1d05391489', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('f7f7dc8b-f05c-425f-b9e3-0cb14ce85dc2', '2026-03-14 10:25:49.444553+05:30', '2026-03-14 10:25:49.444574+05:30', 'Platinum Silver', 'a8e59ad3-2a99-4585-b6c0-4c54ca37bf70', 'f5877b0e-262a-45cd-b57b-4c1d05391489', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('7f5114cf-0aec-44aa-8d1f-4201782cfbd4', '2026-03-14 10:25:49.447872+05:30', '2026-03-14 10:25:49.447891+05:30', '512GB', '9d9a3d78-5eb4-4dee-bd5f-dfaac34b858c', 'f5877b0e-262a-45cd-b57b-4c1d05391489', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('9cab3014-b1bc-4249-9217-38215e98b1e0', '2026-03-14 10:25:49.451396+05:30', '2026-03-14 10:25:49.451421+05:30', '15.6', '6ab34df0-3901-4432-a0ad-853961181c1c', 'f5877b0e-262a-45cd-b57b-4c1d05391489', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('70f9b29c-059d-4778-8178-23a378f3f507', '2026-03-14 10:25:49.454005+05:30', '2026-03-14 10:25:49.454018+05:30', 'AMD Radeon Graphics', '602c9b55-73a0-47e3-be09-515034dc02f7', 'f5877b0e-262a-45cd-b57b-4c1d05391489', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('529beb89-8c65-4f6a-9ed8-0127ba0807ef', '2026-03-14 10:28:05.00304+05:30', '2026-03-14 10:28:05.003075+05:30', '16GB', 'be3e49bc-cd2b-42d0-97ce-24be9193d457', '00412c6b-8ca9-4159-9887-7f980c4e7839', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('80b48374-db38-41dd-9b04-6b4cb1a8c6ef', '2026-03-14 10:28:05.010391+05:30', '2026-03-14 10:28:05.010414+05:30', 'Platinum Silver', 'a8e59ad3-2a99-4585-b6c0-4c54ca37bf70', '00412c6b-8ca9-4159-9887-7f980c4e7839', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('9a450b6f-e377-486d-9b4a-04d3c590610e', '2026-03-14 10:28:05.016836+05:30', '2026-03-14 10:28:05.016879+05:30', '512GB', '9d9a3d78-5eb4-4dee-bd5f-dfaac34b858c', '00412c6b-8ca9-4159-9887-7f980c4e7839', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('2f7ef855-591a-4b42-a53a-1eda3154c3a2', '2026-03-14 10:28:05.024645+05:30', '2026-03-14 10:28:05.024679+05:30', '15.6', '6ab34df0-3901-4432-a0ad-853961181c1c', '00412c6b-8ca9-4159-9887-7f980c4e7839', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('a1cf4028-4d2b-4670-a039-45fd40c96ff3', '2026-03-14 10:28:05.029142+05:30', '2026-03-14 10:28:05.029168+05:30', 'Intel UHD Graphics', '602c9b55-73a0-47e3-be09-515034dc02f7', '00412c6b-8ca9-4159-9887-7f980c4e7839', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('799125b0-a8df-455f-8784-f13d0131d304', '2026-03-14 10:28:47.885303+05:30', '2026-03-14 10:28:47.885334+05:30', '16GB', 'be3e49bc-cd2b-42d0-97ce-24be9193d457', '588805b8-59ff-44dc-909c-7c6377878f8d', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('a878981c-6a35-418f-a291-1a555949bb62', '2026-03-14 10:28:47.896679+05:30', '2026-03-14 10:28:47.896719+05:30', 'Arctic Grey', 'a8e59ad3-2a99-4585-b6c0-4c54ca37bf70', '588805b8-59ff-44dc-909c-7c6377878f8d', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('a01c02c1-952e-4d51-a2e7-8c87ca43c6ed', '2026-03-14 10:28:47.902844+05:30', '2026-03-14 10:28:47.902872+05:30', '512GB', '9d9a3d78-5eb4-4dee-bd5f-dfaac34b858c', '588805b8-59ff-44dc-909c-7c6377878f8d', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('6c34e265-636b-4434-956b-928b7916de13', '2026-03-14 10:28:47.908499+05:30', '2026-03-14 10:28:47.908534+05:30', '14', '6ab34df0-3901-4432-a0ad-853961181c1c', '588805b8-59ff-44dc-909c-7c6377878f8d', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('9e25c1f2-09b6-47d0-959f-ad70050a47fa', '2026-03-14 10:28:47.914037+05:30', '2026-03-14 10:28:47.914071+05:30', 'AMD Radeon Graphics', '602c9b55-73a0-47e3-be09-515034dc02f7', '588805b8-59ff-44dc-909c-7c6377878f8d', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('96b171f5-c79e-4e3c-9a01-d986b5c55371', '2026-03-14 10:29:11.188851+05:30', '2026-03-14 10:29:11.188894+05:30', '8GB', 'be3e49bc-cd2b-42d0-97ce-24be9193d457', '0ef1d0a8-d0e5-449e-94a3-350b042e6c5c', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('f688f448-5942-491b-9e06-be52f4d6a065', '2026-03-14 10:29:11.196595+05:30', '2026-03-14 10:29:11.196623+05:30', 'Mixed Black', 'a8e59ad3-2a99-4585-b6c0-4c54ca37bf70', '0ef1d0a8-d0e5-449e-94a3-350b042e6c5c', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('82a0f4ac-446d-496b-9a64-e50f1cdc9489', '2026-03-14 10:29:11.201148+05:30', '2026-03-14 10:29:11.201176+05:30', '512GB', '9d9a3d78-5eb4-4dee-bd5f-dfaac34b858c', '0ef1d0a8-d0e5-449e-94a3-350b042e6c5c', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('e095f57d-6699-4ffa-bb17-3a3c5c7acc41', '2026-03-14 10:29:11.205536+05:30', '2026-03-14 10:29:11.205565+05:30', '14', '6ab34df0-3901-4432-a0ad-853961181c1c', '0ef1d0a8-d0e5-449e-94a3-350b042e6c5c', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('f8cbc56a-a7e9-43bc-858b-c82a97bef878', '2026-03-14 10:29:11.20994+05:30', '2026-03-14 10:29:11.209966+05:30', 'AMD Radeon Graphics', '602c9b55-73a0-47e3-be09-515034dc02f7', '0ef1d0a8-d0e5-449e-94a3-350b042e6c5c', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('8e7a8a8f-c9cb-43d1-8ade-6d2a39b5f7a5', '2026-03-14 10:29:58.590299+05:30', '2026-03-14 10:29:58.590346+05:30', '16GB', 'be3e49bc-cd2b-42d0-97ce-24be9193d457', 'f5f92e66-5e0b-46f0-844e-3cd90771ed5a', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('d3be4369-eda8-4688-996b-8f192e7b0f27', '2026-03-14 10:29:58.600721+05:30', '2026-03-14 10:29:58.600762+05:30', 'Dark Shadow Gray with Black Thermal Shelf', 'a8e59ad3-2a99-4585-b6c0-4c54ca37bf70', 'f5f92e66-5e0b-46f0-844e-3cd90771ed5a', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('bacd7fdc-6f6e-4c1e-93bc-b3a8677bcaa2', '2026-03-14 10:29:58.605125+05:30', '2026-03-14 10:29:58.605211+05:30', '512GB', '9d9a3d78-5eb4-4dee-bd5f-dfaac34b858c', 'f5f92e66-5e0b-46f0-844e-3cd90771ed5a', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('9f0bf9f4-d76e-4623-bcff-23ddaa40edac', '2026-03-14 10:29:58.610703+05:30', '2026-03-14 10:29:58.610732+05:30', '15.6', '6ab34df0-3901-4432-a0ad-853961181c1c', 'f5f92e66-5e0b-46f0-844e-3cd90771ed5a', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('cfab81a3-1703-4245-9d0f-0fd0d0077cc7', '2026-03-14 10:29:58.616516+05:30', '2026-03-14 10:29:58.616541+05:30', 'GeForce RTX 3050', '602c9b55-73a0-47e3-be09-515034dc02f7', 'f5f92e66-5e0b-46f0-844e-3cd90771ed5a', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('76b49cee-32f4-406b-a71b-ba0cae6c2bb8', '2026-03-14 10:31:20.056504+05:30', '2026-03-14 10:31:20.056537+05:30', 'Obsidian', 'a8e59ad3-2a99-4585-b6c0-4c54ca37bf70', '39a2044d-5cce-451d-83d8-aa5caab6a7ee', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('024e7563-d34d-44d6-808c-56a7dff525bd', '2026-03-14 10:31:20.065197+05:30', '2026-03-14 10:31:20.065234+05:30', '16GB', 'be3e49bc-cd2b-42d0-97ce-24be9193d457', '39a2044d-5cce-451d-83d8-aa5caab6a7ee', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('46d87852-aeb6-439e-bb5b-83ab09592e89', '2026-03-14 10:31:20.070248+05:30', '2026-03-14 10:31:20.070277+05:30', '256GB', '1bfd21a2-bcde-4f75-8ff1-2a0aa722157b', '39a2044d-5cce-451d-83d8-aa5caab6a7ee', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('e3186aa1-4667-4196-8bc4-9774cfebd6b4', '2026-03-14 10:32:10.552293+05:30', '2026-03-14 10:32:10.552339+05:30', 'Icyblue', 'a8e59ad3-2a99-4585-b6c0-4c54ca37bf70', 'd419b806-3560-421e-a56a-ad7d8e3da955', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('996f319c-5cca-4f1a-bcd1-7445179b70af', '2026-03-14 10:32:10.56184+05:30', '2026-03-14 10:32:10.561875+05:30', '12GB', 'be3e49bc-cd2b-42d0-97ce-24be9193d457', 'd419b806-3560-421e-a56a-ad7d8e3da955', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('e24dd030-ff00-4e75-bb11-cf2248663d96', '2026-03-14 10:32:10.567604+05:30', '2026-03-14 10:32:10.567626+05:30', '256GB', '1bfd21a2-bcde-4f75-8ff1-2a0aa722157b', 'd419b806-3560-421e-a56a-ad7d8e3da955', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('673d3662-1b66-4cd7-88a2-779cc17aba2c', '2026-03-14 10:32:47.393319+05:30', '2026-03-14 10:32:47.393346+05:30', 'Sky Blue', 'a8e59ad3-2a99-4585-b6c0-4c54ca37bf70', '77ac31fa-ffd0-4e25-bda8-f4c8e17e1d06', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('c3edf0eb-6ea8-4329-9527-7e2cde72dc50', '2026-03-14 10:32:47.407627+05:30', '2026-03-14 10:32:47.407645+05:30', '12GB', 'be3e49bc-cd2b-42d0-97ce-24be9193d457', '77ac31fa-ffd0-4e25-bda8-f4c8e17e1d06', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('919394a4-1908-4667-bb8d-8fd903bf2557', '2026-03-14 10:32:47.412086+05:30', '2026-03-14 10:32:47.412101+05:30', '512GB', '1bfd21a2-bcde-4f75-8ff1-2a0aa722157b', '77ac31fa-ffd0-4e25-bda8-f4c8e17e1d06', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('5ef5010b-b41b-4a6b-b5bf-fb329351e00d', '2026-03-14 10:35:27.387343+05:30', '2026-03-14 10:35:27.38737+05:30', 'Titanium Black', 'a8e59ad3-2a99-4585-b6c0-4c54ca37bf70', '520795bb-6da2-4a04-ab1a-025a3468ca36', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('e4e4164b-9ba5-48d3-8f5c-95af516ab4d1', '2026-03-14 10:35:27.399088+05:30', '2026-03-14 10:35:27.399125+05:30', '12GB', 'be3e49bc-cd2b-42d0-97ce-24be9193d457', '520795bb-6da2-4a04-ab1a-025a3468ca36', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('c48bb80b-1301-40a1-93a9-b2e4bc4fcc2c', '2026-03-14 10:35:27.403145+05:30', '2026-03-14 10:35:27.403166+05:30', '256GB', '1bfd21a2-bcde-4f75-8ff1-2a0aa722157b', '520795bb-6da2-4a04-ab1a-025a3468ca36', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('72b41a1a-4c2f-46ad-901c-f7ecef38f182', '2026-03-15 01:32:32.222093+05:30', '2026-03-15 01:32:32.222116+05:30', 'Matte Black', 'a8e59ad3-2a99-4585-b6c0-4c54ca37bf70', '40310ee6-fbcd-417d-8379-8f19445a4e2c', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('9ba91f07-f031-4009-beba-c2b14fb91239', '2026-03-15 01:32:32.251759+05:30', '2026-03-15 01:32:32.251766+05:30', '45mm', '84863d50-af2d-4b0d-b1c1-862f07ef9138', '40310ee6-fbcd-417d-8379-8f19445a4e2c', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('2d4a003c-1498-484e-aeb9-f5e44d3ad73b', '2026-03-15 01:32:32.254333+05:30', '2026-03-15 01:32:32.254339+05:30', 'Bluetooth + WI-FI', '352d9fcb-a29e-4904-be6c-1a77f6629427', '40310ee6-fbcd-417d-8379-8f19445a4e2c', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('003eb28f-8f80-4b68-a4db-c4172db22895', '2026-07-24 16:12:15.349204+05:30', '2026-07-24 16:12:15.349213+05:30', 'White', '97be2a10-d909-4bc6-bbc3-828760cc83f1', 'a61224ce-5395-499e-a3ef-6eb0e38717e2', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('163c1871-2d67-4cf0-8b43-f0b9827e7160', '2026-07-24 16:12:15.36373+05:30', '2026-07-24 16:12:15.363738+05:30', '1TB', '82122b47-c0d1-4a98-bdc8-9edbb0242a9d', 'a61224ce-5395-499e-a3ef-6eb0e38717e2', 0);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('02b43120-d660-490c-81b8-80e4fd58ac1c', '2026-03-14 10:36:00.052942+05:30', '2026-04-17 12:50:23.7002+05:30', '8GB', 'be3e49bc-cd2b-42d0-97ce-24be9193d457', 'c7f87bf9-14db-4af3-9a20-4c6d85fbc99e', 1);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('d054c7dc-357f-4112-85d6-0fb68f4d5514', '2026-03-14 10:36:00.059294+05:30', '2026-04-17 12:50:23.700619+05:30', '128GB', '1bfd21a2-bcde-4f75-8ff1-2a0aa722157b', 'c7f87bf9-14db-4af3-9a20-4c6d85fbc99e', 2);
INSERT INTO public.products_variantattributevalue (uid, created_at, updated_at, value, attribute_id, variant_id, index) VALUES ('676da5b4-e581-4738-9059-cc68edb50ff7', '2026-03-14 10:36:00.041348+05:30', '2026-04-17 12:50:23.700957+05:30', 'Black Infinity', 'a8e59ad3-2a99-4585-b6c0-4c54ca37bf70', 'c7f87bf9-14db-4af3-9a20-4c6d85fbc99e', 0);


--
-- Name: products_product_categories_id_seq; Type: SEQUENCE SET; Schema: public; Owner: ecommerce_admin
--

SELECT pg_catalog.setval('public.products_product_categories_id_seq', 69, true);


--
-- Name: products_producthighlight_id_seq; Type: SEQUENCE SET; Schema: public; Owner: ecommerce_admin
--

SELECT pg_catalog.setval('public.products_producthighlight_id_seq', 90, true);


--
-- Name: products_productimage_id_seq; Type: SEQUENCE SET; Schema: public; Owner: ecommerce_admin
--

SELECT pg_catalog.setval('public.products_productimage_id_seq', 245, true);


--
-- Name: products_specificationgroup_id_seq; Type: SEQUENCE SET; Schema: public; Owner: ecommerce_admin
--

SELECT pg_catalog.setval('public.products_specificationgroup_id_seq', 869, true);


--
-- Name: products_specificationitem_id_seq; Type: SEQUENCE SET; Schema: public; Owner: ecommerce_admin
--

SELECT pg_catalog.setval('public.products_specificationitem_id_seq', 3102, true);


--
-- PostgreSQL database dump complete
--

\unrestrict 3bJeqo2HyTAqhskHSu6ML87pYErUeVHIRrs7Lwoyzp3A2IxsdyZlbDYriJul4MF

