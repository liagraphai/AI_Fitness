// MARK: - AI Fitness · iOS Design System
// 基于《设计风格.html》与《产品策划书完整版》提炼
// 目标：高 polish 训练后数据呈现 Demo · 科技极客风 + 仪表盘感

import SwiftUI

// ═══════════════════════════════════════════════════════════════════
// MARK: - 1. Color Tokens
// ═══════════════════════════════════════════════════════════════════

struct DSColor {
    // --- Background Layers (暗色为先，用层级表达深度) ---
    static let bgPrimary    = Color(hex: 0x0B0F14) // 最底层
    static let bgCard       = Color(hex: 0x141A22) // 卡片背景
    static let bgElevated   = Color(hex: 0x1C2530) // 指标卡 / 图表容器

    // --- Foreground / Text ---
    static let fgPrimary    = Color(hex: 0xE8EEF5) // 主文字 / Hero 数字
    static let fgSecondary  = Color(hex: 0x8A95A4) // 副标题 / 说明文字
    static let fgMuted      = Color(hex: 0x4A5566) // 最弱文字 / Y 轴标签

    // --- Border / Divider ---
    static let border       = Color(hex: 0x243140) // 卡片边框
    static let divider      = Color(hex: 0x1A2330) // 列表分割线

    // --- 强度区间 Zone 色阶（业界标准 5 色） ---
    static let zone1        = Color(hex: 0x6BB6FF) // Z1 恢复
    static let zone2        = Color(hex: 0x4ADE80) // Z2 有氧
    static let zone3        = Color(hex: 0xFACC15) // Z3 耐力
    static let zone4        = Color(hex: 0xFB923C) // Z4 乳酸阈
    static let zone5        = Color(hex: 0xEF4444) // Z5 无氧

    // --- 品牌强调 ---
    static let accent       = Color(hex: 0x00E5FF) // 品牌青色
    static let accentSoft   = Color(hex: 0x00E5FF).opacity(0.125) // 青色低透明

    // --- 语义色 ---
    static let warning      = Color(hex: 0xF59E0B) // 注意 / 中度风险
    static let danger       = Color(hex: 0xEF4444) // 异常 / 未完成

    // --- 人体图肌群 5 色阶 ---
    static let fatigue5     = Color(hex: 0xEF4444) // 红 · 主刺激 >80%
    static let fatigue4     = Color(hex: 0xFB923C) // 橙 · 次刺激 60-80%
    static let fatigue3     = Color(hex: 0xFACC15) // 黄 · 参与 40-60%
    static let fatigue2     = Color(hex: 0x4ADE80) // 绿 · 恢复中 20-40%
    static let fatigue1     = Color(hex: 0x4A5566) // 灰 · 未明显参与 <20%

    /// 根据 zone 编号获取颜色
    static func zone(_ level: Int) -> Color {
        switch level {
        case 1: return zone1
        case 2: return zone2
        case 3: return zone3
        case 4: return zone4
        case 5: return zone5
        default: return fgMuted
        }
    }

    /// 根据疲劳百分比获取肌群颜色
    static func fatigue(percent: Double) -> Color {
        switch percent {
        case 80...100: return fatigue5
        case 60..<80:  return fatigue4
        case 40..<60:  return fatigue3
        case 20..<40:  return fatigue2
        default:       return fatigue1
        }
    }
}

// ═══════════════════════════════════════════════════════════════════
// MARK: - 2. Typography
// ═══════════════════════════════════════════════════════════════════

// 纪律 01: 数字必 mono — 所有数据、时间码、百分比一律等宽字体

struct DSFont {
    // --- UI 字体 (标题、正文、标签) ---
    // iOS 等价: SF Pro / Inter
    static let pageTitle    = Font.system(size: 22, weight: .bold, design: .default)
    static let sectionTitle = Font.system(size: 11, weight: .semibold, design: .default)
    static let bodyText     = Font.system(size: 13, weight: .regular, design: .default)
    static let caption      = Font.system(size: 10, weight: .medium, design: .default)

    // --- 数据字体 (数字、指标、时间码) ---
    // iOS 等价: SF Mono / JetBrains Mono
    static let heroNumber   = Font.system(size: 56, weight: .semibold, design: .monospaced)
    static let metricValue  = Font.system(size: 22, weight: .semibold, design: .monospaced)
    static let dataLabel    = Font.system(size: 12, weight: .medium, design: .monospaced)
    static let dataSmall    = Font.system(size: 10, weight: .medium, design: .monospaced)
    static let unitText     = Font.system(size: 18, weight: .medium, design: .monospaced)
    static let yAxisLabel   = Font.system(size: 9, weight: .medium, design: .monospaced)
}

// ═══════════════════════════════════════════════════════════════════
// MARK: - 3. Spacing & Layout
// ═══════════════════════════════════════════════════════════════════

struct DSSpacing {
    // --- 基础间距（4pt 网格） ---
    static let xs: CGFloat   = 4
    static let sm: CGFloat   = 8
    static let md: CGFloat   = 12
    static let lg: CGFloat   = 16
    static let xl: CGFloat   = 20
    static let xxl: CGFloat  = 32
    static let xxxl: CGFloat = 48

    // --- 页面 ---
    static let pageHorizontal: CGFloat = 16  // 页面左右边距
    static let pageSafeTop: CGFloat    = 32  // 顶部安全距离
    static let sectionGap: CGFloat     = 48  // section 间距

    // --- 卡片 ---
    static let cardPadding: CGFloat    = 20  // 卡片内边距
    static let cardGap: CGFloat        = 8   // 卡片间距

    // --- 指标网格 ---
    static let metricsGridGap: CGFloat = 8   // 2x2 指标卡间距
}

struct DSRadius {
    static let card: CGFloat    = 12
    static let metric: CGFloat  = 10
    static let chart: CGFloat   = 10
    static let chip: CGFloat    = 6
    static let swatch: CGFloat  = 8
}

// ═══════════════════════════════════════════════════════════════════
// MARK: - 4. Component Styles
// ═══════════════════════════════════════════════════════════════════

// --- 4.1 卡片 ---
// 纪律 05: 卡片不投影 — 用边框 + 背景层级表达深度，box-shadow 严格禁用

struct DSCardStyle: ViewModifier {
    var elevated: Bool = false

    func body(content: Content) -> some View {
        content
            .padding(DSSpacing.cardPadding)
            .background(elevated ? DSColor.bgElevated : DSColor.bgCard)
            .overlay(
                RoundedRectangle(cornerRadius: DSRadius.card)
                    .stroke(DSColor.border, lineWidth: 1)
            )
            .clipShape(RoundedRectangle(cornerRadius: DSRadius.card))
    }
}

extension View {
    func dsCard(elevated: Bool = false) -> some View {
        modifier(DSCardStyle(elevated: elevated))
    }
}

// --- 4.2 指标卡 ---

struct DSMetricCard: View {
    let label: String
    let value: String
    let unit: String?

    init(label: String, value: String, unit: String? = nil) {
        self.label = label
        self.value = value
        self.unit = unit
    }

    var body: some View {
        VStack(alignment: .leading, spacing: DSSpacing.xs) {
            Text(label.uppercased())
                .font(DSFont.dataSmall)
                .foregroundColor(DSColor.fgSecondary)
                .tracking(0.8)

            HStack(alignment: .lastTextBaseline, spacing: 2) {
                Text(value)
                    .font(DSFont.metricValue)
                    .foregroundColor(DSColor.fgPrimary)
                if let unit = unit {
                    Text(unit)
                        .font(Font.system(size: 13, weight: .medium, design: .monospaced))
                        .foregroundColor(DSColor.fgSecondary)
                }
            }
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 12)
        .background(DSColor.bgElevated)
        .overlay(
            RoundedRectangle(cornerRadius: DSRadius.metric)
                .stroke(DSColor.border, lineWidth: 1)
        )
        .clipShape(RoundedRectangle(cornerRadius: DSRadius.metric))
    }
}

// --- 4.3 Section Title ---

struct DSSectionTitle: View {
    let text: String

    var body: some View {
        Text(text.uppercased())
            .font(DSFont.sectionTitle)
            .foregroundColor(DSColor.fgSecondary)
            .tracking(1.0)
    }
}

// --- 4.4 Hero 大数字 ---

struct DSHeroNumber: View {
    let value: String
    let label: String

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack(alignment: .lastTextBaseline, spacing: 4) {
                Text(value)
                    .font(DSFont.heroNumber)
                    .foregroundColor(DSColor.fgPrimary)
                    .tracking(-1.0)
                Text(label)
                    .font(DSFont.unitText)
                    .foregroundColor(DSColor.fgSecondary)
            }
        }
    }
}

// --- 4.5 动作时间轴 Strip ---

struct DSActionStrip: View {
    struct Segment {
        let name: String
        let flex: CGFloat
        let zone: Int
    }

    let segments: [Segment]

    var body: some View {
        GeometryReader { geo in
            HStack(spacing: 0) {
                ForEach(Array(segments.enumerated()), id: \.offset) { _, segment in
                    Text(segment.name)
                        .font(.system(size: 10, weight: .semibold))
                        .foregroundColor(.white.opacity(0.92))
                        .frame(maxWidth: .infinity)
                        .frame(height: 28)
                        .background(DSColor.zone(segment.zone))
                }
            }
        }
        .frame(height: 28)
        .clipShape(RoundedRectangle(cornerRadius: DSRadius.chip))
        .overlay(
            RoundedRectangle(cornerRadius: DSRadius.chip)
                .stroke(DSColor.border, lineWidth: 1)
        )
    }
}

// --- 4.6 异常标记行（屏 2 核心） ---

struct DSAlertBadge: View {
    let text: String

    var body: some View {
        HStack(spacing: 6) {
            Image(systemName: "exclamationmark.triangle.fill")
                .font(.system(size: 11))
                .foregroundColor(DSColor.danger)
            Text(text)
                .font(DSFont.bodyText)
                .foregroundColor(DSColor.fgSecondary)
        }
    }
}

// --- 4.7 疲劳条形图 ---

struct DSFatigueBar: View {
    let label: String
    let percent: Double
    let recommended: Bool

    var body: some View {
        HStack(spacing: DSSpacing.md) {
            Text(label)
                .font(DSFont.dataLabel)
                .foregroundColor(DSColor.fgSecondary)
                .frame(width: 80, alignment: .leading)

            GeometryReader { geo in
                ZStack(alignment: .leading) {
                    RoundedRectangle(cornerRadius: 3)
                        .fill(DSColor.bgElevated)
                        .frame(height: 8)
                    RoundedRectangle(cornerRadius: 3)
                        .fill(DSColor.fatigue(percent: percent))
                        .frame(width: geo.size.width * percent / 100, height: 8)
                }
            }
            .frame(height: 8)

            Text("\(Int(percent))%")
                .font(DSFont.dataSmall)
                .foregroundColor(DSColor.fgPrimary)
                .frame(width: 32, alignment: .trailing)

            if recommended {
                Text("推荐")
                    .font(.system(size: 9, weight: .semibold))
                    .foregroundColor(DSColor.accent)
                    .padding(.horizontal, 6)
                    .padding(.vertical, 2)
                    .background(DSColor.accentSoft)
                    .clipShape(RoundedRectangle(cornerRadius: 4))
            }
        }
        .frame(height: 28)
    }
}

// ═══════════════════════════════════════════════════════════════════
// MARK: - 5. Design Rules (五条纪律)
// ═══════════════════════════════════════════════════════════════════

/*
 ┌────────────────────────────────────────────────────────────────────┐
 │ 01. 数字必 mono                                                     │
 │     所有数据、时间码、百分比 → DSFont.heroNumber / metricValue / dataLabel  │
 │     仪表盘灵魂在数字纵向对齐                                              │
 ├────────────────────────────────────────────────────────────────────┤
 │ 02. 强度曲线"压"在 Zone 背景上                                          │
 │     曲线穿过 Z1-Z5 色带背景层，色带 opacity 约 22%                        │
 │     参考 Polar Vantage 标准画法                                       │
 ├────────────────────────────────────────────────────────────────────┤
 │ 03. 不放 Emoji 装饰                                                  │
 │     仅使用 SF Symbols line icon，单色 / 无填充                          │
 │     异常标记: exclamationmark.triangle                                │
 │     方向箭头: arrow.up.right / chevron.right                         │
 ├────────────────────────────────────────────────────────────────────┤
 │ 04. 暗色为先                                                         │
 │     默认 Dark Mode，bgPrimary #0B0F14                               │
 │     Light Mode 后置可选，不阻塞第一版                                    │
 ├────────────────────────────────────────────────────────────────────┤
 │ 05. 卡片不投影                                                        │
 │     .shadow() 禁用                                                  │
 │     深度表达 = border(1px #243140) + background 层级                   │
 │     bgPrimary < bgCard < bgElevated                                │
 └────────────────────────────────────────────────────────────────────┘
*/

// ═══════════════════════════════════════════════════════════════════
// MARK: - 6. Animation Tokens
// ═══════════════════════════════════════════════════════════════════

struct DSAnimation {
    // Tab 切换: 轻量 fade + slide
    static let tabSwitch = Animation.easeInOut(duration: 0.25)

    // 曲线绘制: 0.6s 从左到右
    static let chartDraw = Animation.easeOut(duration: 0.6)

    // 异常行高亮: 轻微 fade-in
    static let alertReveal = Animation.easeIn(duration: 0.3)

    // 人体图肌群渐显
    static let bodyMapReveal = Animation.easeOut(duration: 0.4)

    // 通用交互反馈
    static let press = Animation.easeInOut(duration: 0.15)
}

// ═══════════════════════════════════════════════════════════════════
// MARK: - 7. Screen Architecture
// ═══════════════════════════════════════════════════════════════════

/*
 ┌─────────────────────────────────────────────────┐
 │            [ 总览 ]  [ 动作 ]  [ 身体 ]             │  ← Top Tab Bar
 ├─────────────────────────────────────────────────┤
 │                                                 │
 │  屏 1: 总览 (Overview)                            │
 │  ├── 顶部上下文 (日期/时间/类型/时长)                   │
 │  ├── Hero 大数字 (148 avg)                        │
 │  ├── 辅助指标 (Peak 178 · 189 kcal)              │
 │  ├── 强度曲线 + Zone 色带                           │
 │  ├── 动作时间轴 Strip                              │
 │  └── 关键指标 2×2 Grid                            │
 │      (TRIMP / Z2时长 / 恢复预估 / 完成度)             │
 │                                                 │
 │  屏 2: 动作 (Exercises)                           │
 │  ├── 动作卡片列表                                   │
 │  │   ├── 序号 / 动作名 / 组×次 / 时长                │
 │  │   ├── Peak Zone / 完成度                       │
 │  │   ├── Mini 强度曲线                             │
 │  │   └── ⚠ 异常标记 (红色左边框, 完成度<100%)         │
 │  └── Thruster 行 = 视觉锚点 + 叙事钩子              │
 │                                                 │
 │  屏 3: 身体 (Body)                                │
 │  ├── 综合得分 (82/100)                            │
 │  ├── 解剖学人体图 (前/后) + 5色阶肌群着色              │
 │  ├── 疲劳态条形图                                   │
 │  └── 下次训练建议 (2-3条可执行)                       │
 │                                                 │
 └─────────────────────────────────────────────────┘
*/

// ═══════════════════════════════════════════════════════════════════
// MARK: - 8. Interaction Spec
// ═══════════════════════════════════════════════════════════════════

/*
 Priority P0 (Must-have for Demo):
 ─────────────────────────────────────────────────
 • 屏1 点击曲线 → Tooltip (时间, 强度值, 当前动作)
 • 屏1 Tap 动作Strip → 跳转屏2对应动作行
 • 屏2 Tap 异常动作行 → 展开异常说明
 • 屏间 Tab 切换 → 保留页面状态

 Priority P1 (Nice-to-have):
 ─────────────────────────────────────────────────
 • 屏1 Tap 指标卡 → 显示指标解释弹层
 • 屏3 Tap 疲劳条形图某肌群 → 人体图高亮对应区域
 • 屏2 Tap 动作行 → 跳转屏3对应肌群

 NEXT (不进入本期):
 ─────────────────────────────────────────────────
 • 长按曲线细粒度
 • 展开 set-by-set 明细
 • 长周期趋势
*/

// ═══════════════════════════════════════════════════════════════════
// MARK: - 9. Copy Guidelines (文案原则)
// ═══════════════════════════════════════════════════════════════════

/*
 调性: 仪表盘语言 · 克制 · 确定性

 ✓ DO:
   - "Peak 178"
   - "Recovery Estimate · 24h"
   - "High Functional Intensity"
   - "Last set 11/12 · Possible form breakdown"
   - "腿/臀链刺激已达 88%，24h 内不建议继续安排高强度下肢训练"

 ✗ DON'T:
   - "你今天表现太棒了！"
   - "燃爆全场！再接再厉！"
   - "AI 教练正在关心你"
   - emoji 装饰 🔥💪🏆
   - 游戏化徽章、打卡动效
*/

// ═══════════════════════════════════════════════════════════════════
// MARK: - 10. Helper Extension
// ═══════════════════════════════════════════════════════════════════

extension Color {
    init(hex: UInt, alpha: Double = 1.0) {
        self.init(
            .sRGB,
            red: Double((hex >> 16) & 0xFF) / 255.0,
            green: Double((hex >> 8) & 0xFF) / 255.0,
            blue: Double(hex & 0xFF) / 255.0,
            opacity: alpha
        )
    }
}

// ═══════════════════════════════════════════════════════════════════
// MARK: - 11. Quick Reference Card
// ═══════════════════════════════════════════════════════════════════

/*
 ┌──────────────────────────────────────────────────────────┐
 │                DESIGN SYSTEM CHEAT SHEET                 │
 ├──────────────────────────────────────────────────────────┤
 │                                                          │
 │  BACKGROUND STACK:                                       │
 │  #0B0F14 (page) → #141A22 (card) → #1C2530 (elevated)  │
 │                                                          │
 │  TEXT STACK:                                             │
 │  #E8EEF5 (primary) → #8A95A4 (secondary) → #4A5566     │
 │                                                          │
 │  ZONE COLORS:                                            │
 │  Z1:#6BB6FF  Z2:#4ADE80  Z3:#FACC15  Z4:#FB923C  Z5:红  │
 │                                                          │
 │  ACCENT: #00E5FF (cyan)                                  │
 │                                                          │
 │  FONTS:                                                  │
 │  UI = SF Pro (.default)                                  │
 │  DATA = SF Mono (.monospaced)                            │
 │  Hero = 56pt semibold mono, tracking -0.02em             │
 │  Metric = 22pt semibold mono                             │
 │  Label = 10-12pt medium mono UPPERCASE                   │
 │                                                          │
 │  CARD:                                                   │
 │  radius 12 · border 1px #243140 · NO shadow             │
 │  padding 20 horizontal, 20 vertical                      │
 │                                                          │
 │  GRID:                                                   │
 │  4pt base · page margin 16 · card gap 8                  │
 │                                                          │
 │  ANIMATION:                                              │
 │  tab: 0.25s ease · chart: 0.6s ease-out · alert: 0.3s   │
 │                                                          │
 └──────────────────────────────────────────────────────────┘
*/
