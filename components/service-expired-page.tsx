export function ServiceExpiredPage({ locale = 'en' }: { locale?: string }) {
  const zh = locale.toLowerCase().startsWith('zh')
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-6 py-16 text-foreground">
      <section className="w-full max-w-xl rounded-xl border border-border bg-card p-8 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          Service Notice
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">
          {zh ? '您的网站服务已到期' : 'Website Service Has Expired'}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {zh
            ? '如需恢复访问，请联系客服人员办理续费。'
            : 'Please contact your service representative to renew and restore public access.'}
        </p>
        <a
          className="mt-8 inline-flex min-h-11 items-center rounded-md border border-border px-5 text-sm font-semibold hover:border-primary hover:text-primary"
          href="/admin/login"
        >
          {zh ? '管理员登录' : 'Administrator Login'}
        </a>
      </section>
    </div>
  )
}
