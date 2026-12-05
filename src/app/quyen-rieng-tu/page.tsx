import { pageMetadata, publicPages } from '../../lib/seo';
import { getSiteContent } from '../../lib/siteContent';

export const metadata = pageMetadata({ path: '/quyen-rieng-tu', ...publicPages['/quyen-rieng-tu'] });

export default async function PrivacyPage() {
  const { general } = await getSiteContent();
  const email = general.emailContact || 'admin@hientraining.com';

  return (
    <div className="mx-auto max-w-3xl px-4 pb-12 pt-24 sm:px-6">
      <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 leading-relaxed text-slate-700 sm:p-9">
        <h1 className="text-3xl font-extrabold text-slate-900">Quyền riêng tư tại Hiến Training</h1>
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900">Thông tin bạn gửi</h2>
          <p>Khi bạn gửi yêu cầu tư vấn, Hiến Training lưu tên, số điện thoại, email, nhu cầu tư vấn và ghi chú bạn cung cấp để xử lý yêu cầu và liên hệ lại. Nếu bạn đặt lịch, thông tin còn có ngày giờ, hình thức gặp và địa điểm bạn điền.</p>
          <p>Đối với tài liệu có biểu mẫu đăng ký, website lưu tên, số điện thoại và email nếu bạn điền để ghi nhận yêu cầu tải. Checklist công khai có thể tải trực tiếp.</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900">Dịch vụ hỗ trợ website</h2>
          <p>Website sử dụng Supabase để lưu biểu mẫu. Khi được cấu hình, email, Telegram và Google Calendar hỗ trợ thông báo hoặc xử lý lịch hẹn. Thông tin cần thiết cho từng yêu cầu có thể được chuyển qua các dịch vụ này.</p>
          <p>Google Analytics và Google Tag Manager hỗ trợ đo lượt truy cập và sự kiện tương tác. Sự kiện xác nhận gửi tư vấn không kèm tên, số điện thoại, email hoặc nội dung ghi chú trong biểu mẫu.</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900">Liên hệ về dữ liệu của bạn</h2>
          <p>Để hỏi về thông tin đã gửi, yêu cầu cập nhật hoặc xóa dữ liệu, vui lòng liên hệ{' '}
            <a href={`mailto:${email}`} className="font-semibold text-orange-800 underline underline-offset-4">{email}</a>.
          </p>
        </section>
      </article>
    </div>
  );
}
