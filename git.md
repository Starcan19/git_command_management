**Yeni Repo Oluştur		:	git init**

Bu komut, bulunduğunuz klasörde .git adlı gizli bir klasör oluşturur ve bu klasör, Git’in sürüm kontrolü için gerekli tüm bilgileri tutar.





Değişiklikleri ekleme		:	git add .     git add <dosya>	

Projeye yeni dosyalar eklediğinizde veya mevcut dosyalarda değişiklik yaptığınızda, bu değişiklikleri Git’e bildirmeniz gerekir.





Değişiklik Kaydetme 		:	git commit -m "mesaj"

Staging alanına eklenen değişiklikler, commit ile yerel depoda kayıt altına alınır. Commit, yapılan değişikliklerin bir anlık görüntüsüdür.



Ana dalı (branch) adlandırma	:	git branch -m main 

Git varsayılan olarak master dalı oluşturur, ancak günümüzde yaygın olarak ana dal main olarak adlandırılır.



**Uzaktaki depo bağlantısı ekleme	:git remote add origin <repository-url>**

Projeyi GitHub gibi bir uzak depoya bağlamak için uzak depo URL'sini belirtmek gerekir.



Durum kontrolü			:	git status

Geçmişi görme:			:	git log

Dosya durumunu sıfırlama	:	git restore <dosya>

Tüm değişiklikleri geri alma	:	git reset --hard HEAD

Depoyu klonlama			:	git clone <url>

Depoyu güncelleme		:	git pull

Depoya gönderme			:	git push

