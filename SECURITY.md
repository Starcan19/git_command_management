# Güvenlik Politikası

## Güvenlik Açığı Bildirimi

Bir güvenlik açığı tespit ettiyseniz, lütfen herkese açık issue yerine özel olarak bakımcıya iletin.

## Kapsam

Özellikle aşağıdaki alanlar kritik kabul edilir:

- `server.js` içindeki komut çalıştırma akışı
- Dosya yolu ve çalışma dizini işlemleri
- HTTP endpointleri (`/execute`, `/changedir`)

## Not

Bu proje komut çalıştırma özelliği içerdiği için yalnızca güvenilir makinelerde kullanılmalıdır.
