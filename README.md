# Báo cáo bài tập Session 4: Validation và REST API

## Bài 1: DTO Validation nâng cao

Gửi mật khẩu `123456` tới `POST /users` nhận `400 Bad Request` với thông báo: “Mật khẩu phải có ít nhất 1 chữ hoa, 1 chữ thường và 1 chữ số”.

![Kết quả kiểm tra mật khẩu](img/bai-1-mat-khau-khong-hop-le.png)

## Bài 2: Pagination và Sort

Terminal hiển thị `page: 2`, `limit: 15`, `sortBy: 'name'`, `sortOrder: 'desc'`. Kiểu của `page` và `limit` đều là `number`.

![Kết quả pagination trong terminal](img/bai-2-pagination-terminal.png)

## Bài 3: Gộp DTO với IntersectionType

Request `PATCH /posts/1` gửi thông tin bài viết cùng các trường phân quyền và nhận `200 OK`. Terminal hiển thị payload gồm `title`, `content`, `isPinned` và `status`.

![Request cập nhật bài viết](img/bai-3-cap-nhat-bai-viet.png)

![Payload gộp trong terminal](img/bai-3-payload-terminal.png)

## Bài 4: Custom Validator Decorator

Gửi ngày kết thúc trước ngày bắt đầu tới `POST /events` nhận `400 Bad Request` và thông báo ngày kết thúc phải lớn hơn ngày bắt đầu.

![Kết quả kiểm tra ngày](img/bai-4-ngay-ket-thuc-khong-hop-le.png)

## Bài 5: HATEOAS Response

Kết quả chi tiết sản phẩm chứa `data` và danh sách `_links` với các hành động `self`, `update`, `delete` và `buy`, kèm URL và HTTP method tương ứng.

![Kết quả HATEOAS](img/bai-5-hateoas-product.png)

## Bài 6: Upload file avatar

Gửi ảnh PNG tới `POST /users/1/avatar` nhận `201 Created`, kèm thông tin file và đường dẫn lưu. File `test-3mb.jpg` bị từ chối với `400 Bad Request` do vượt giới hạn 2 MB.

![Upload avatar thành công](img/bai-6-upload-avatar-thanh-cong.png)

![Từ chối file vượt dung lượng](img/bai-6-file-vuot-2mb.png)

