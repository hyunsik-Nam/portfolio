"use client";

import dynamic from "next/dynamic";

const AdminScreen = dynamic(() => import("@/components/screens/AdminScreen"), {
  ssr: false,
});

/** Admin 프로젝트 관리 페이지 */
export default function AdminPage() {
  return (
    <main style={{ width: "100%", height: "100vh" }}>
      <AdminScreen />
    </main>
  );
}
