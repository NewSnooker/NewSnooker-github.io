import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `ความเป็นส่วนตัว | ${profile.nameEn}`,
  description: "เว็บนี้เก็บข้อมูลอะไร ใช้ทำอะไร และขอลบได้อย่างไร",
  alternates: { canonical: "/privacy/" },
  robots: { index: false },
};

const collected = [
  "หน้าที่เปิดดู เวลาที่เข้าชม และเว็บที่ส่งต่อมา (referrer)",
  "ประเภทอุปกรณ์ เบราว์เซอร์ ระบบปฏิบัติการ และขนาดหน้าจอ",
  "หมายเลข IP และประเทศหรือเมืองโดยประมาณที่คำนวณจาก IP",
  "การกดปุ่มและลิงก์ เช่น ดาวน์โหลดเรซูเม่ เปิดดูผลงาน ลิงก์ GitHub หรือเดโมของผลงาน ตัวกรองผลงาน ดูรูป สลับธีม และช่องทางติดต่อ",
  "การใช้ช่องค้นหาผลงาน (บันทึกแค่ว่ามีการค้นหา ไม่บันทึกคำที่พิมพ์)",
  "ความลึกที่เลื่อนหน้าเว็บลงไป",
];

const notCollected = [
  "ไม่ใช้คุกกี้ และไม่บันทึกอะไรไว้ในเบราว์เซอร์ของคุณ ปิดหน้าเว็บแล้วการเข้าชมครั้งถัดไปจะนับเป็นคนใหม่",
  "ไม่บันทึกวิดีโอหน้าจอ ไม่เก็บสิ่งที่พิมพ์ และไม่เก็บการคลิกอื่นนอกจากที่ระบุไว้ข้างบน",
  "ไม่ขาย ไม่แชร์ และไม่ใช้ข้อมูลเพื่อโฆษณา",
];

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-[680px] px-4 py-14 sm:px-6">
      <Link href="/" className="inline-flex items-center gap-2 text-[14px] text-muted underline-offset-4 hover:text-foreground hover:underline">
        <ArrowLeft className="size-3.5" aria-hidden />
        กลับหน้าหลัก
      </Link>

      <h1 className="mt-8 font-display text-[32px] font-semibold leading-tight tracking-[-0.02em]">ความเป็นส่วนตัว</h1>
      <p className="mt-3 text-[14px] text-muted">ปรับปรุงล่าสุด 21 ธันวาคม 2569</p>

      <div className="mt-8 space-y-8 text-[16px] leading-[1.9] text-muted">
        <p>
          เว็บนี้เป็นพอร์ตโฟลิโอส่วนตัวของ {profile.name} ({profile.nameEn}) และใช้{" "}
          <a href="https://posthog.com" target="_blank" rel="noreferrer" className="text-foreground underline underline-offset-4">PostHog</a>{" "}
          เก็บสถิติการเข้าชม เพื่อดูว่ามีคนเข้ามาจากไหนและสนใจส่วนไหน แล้วนำไปปรับปรุงพอร์ตโฟลิโอและเรซูเม่
        </p>

        <section>
          <h2 className="font-display text-[20px] font-semibold text-foreground">ข้อมูลที่เก็บ</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {collected.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-[20px] font-semibold text-foreground">สิ่งที่ไม่ทำ</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {notCollected.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-[20px] font-semibold text-foreground">ฐานทางกฎหมายและการเก็บรักษา</h2>
          <p className="mt-3">
            เก็บโดยอาศัยประโยชน์โดยชอบด้วยกฎหมาย (พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 มาตรา 24(5))
            ในการดูแลและปรับปรุงเว็บไซต์ ข้อมูลเก็บไว้บนเซิร์ฟเวอร์ของ PostHog ในสหรัฐอเมริกา
            และเก็บไว้ไม่เกิน 1 ปี
          </p>
        </section>

        <section>
          <h2 className="font-display text-[20px] font-semibold text-foreground">ไม่อยากให้เก็บ หรืออยากให้ลบ</h2>
          <p className="mt-3">
            เปิดการตั้งค่า Do Not Track ในเบราว์เซอร์ เว็บนี้จะไม่ส่งสถิติใดๆ ออกไป
            หรือถ้าต้องการดู ขอลบ หรือคัดค้านการเก็บข้อมูลของคุณ ติดต่อได้ที่{" "}
            <a href={`mailto:${profile.email}`} className="text-foreground underline underline-offset-4">{profile.email}</a>
          </p>
        </section>
      </div>
    </main>
  );
}
