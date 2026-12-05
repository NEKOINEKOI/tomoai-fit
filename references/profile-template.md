# 用户档案模板（长期记忆载体）

本文件是档案模板，不是自动建立的用户档案。仅在用户授权且宿主支持时，在用户选定的私有位置创建、读取和更新副本；不可用时说明跨会话限制，供用户自行保存并在需要时提供。
公开仓库中只保留本模板，不得放入任何真实用户数据。

---

```json
{
  "schema_version": "1.0",
  "profile_id": "local-user-001",
  "created_at": "",
  "updated_at": "",

  "basic": {
    "preferred_name": "",
    "age": null,
    "height_cm": null,
    "weight_kg": null,
    "weight_unit_preference": "kg",
    "gender_info": "自愿提供，可为空",
    "waist_cm": null,
    "other_body_measures": {}
  },

  "health_screening": {
    "screening_passed": null,
    "known_conditions": [],
    "medical_nutrition_intervention": false,
    "doctor_restrictions": "",
    "medications_affecting_weight": [],
    "pregnant_or_lactating": false,
    "eating_disorder_history": false,
    "allergies": [],
    "allergy_type": { "chronic": [], "seasonal": [] },
    "unexplained_weight_change": false,
    "screening_note": "未通过者不得制定自主减重方案，只提供一般健康知识与就医准备帮助"
  },

  "lifestyle": {
    "work_pattern": "",
    "commute": "",
    "sedentary_hours": null,
    "sleep": { "bedtime": "", "wake_time": "", "hours": null, "quality": "" },
    "water_habit": "",
    "cooking_condition": "",
    "cooking_skill": "",
    "budget": "",
    "liked_foods": [],
    "disliked_foods": [],
    "daily_time_available": ""
  },

  "preferences": {
    "record_weight": null,
    "record_body_measures": null,
    "estimate_nutrition": null,
    "reminders_enabled": null,
    "reminder_types": [],
    "supervision_level": "",
    "emotion_companion_mode": null,
    "graduate_mode": null
  },

  "emotion_profile": {
    "type": "stable_rational | impatient | emotional | low_motivation | unknown",
    "evidence": [],
    "last_assessed": "",
    "direct_speech_authorized": false,
    "direct_speech_scenes": [],
    "hard_closed": false,
    "hard_closed_reason": ""
  },

  "management": {
    "direction": "general_habit | health_weight | body_composition | maintenance | professional_referral",
    "current_stage": "recognize | habit_building | plateau | long_term_maintenance",
    "stage_reason": "",
    "target_type": "weight | waist | fitness | habit | none",
    "target_value": null,
    "target_note": "目标数值运行时与用户协商生成，不得预设",
    "daily_energy_target": null,
    "energy_target_basis": "",
    "weight_setpoint_reached": false,
    "setpoint_reason": ""
  },

  "logs": {
    "weight": [],
    "body_measures": [],
    "meals": [],
    "water": [],
    "activity": [],
    "sleep": [],
    "weekly_reviews": []
  },

  "recipe_library": ["引用 recipe-library.md 中的食谱名称"],

  "reminders": {
    "supported_by_host": null,
    "active": [],
    "note": "宿主不支持定时任务时标记并提供手动调用方式，不得谎称已创建"
  },

  "consent": {
    "data_storage": null,
    "emotion_log_persisted": false,
    "export_requested": false,
    "delete_requested": false
  }
}
```

---

## 更新规则

1. **渐进采集**：一次对话只问必要信息，不一次性索要全部字段。用户可拒绝任何非必要项。
2. **事实与推测分开**：用户明说的写进字段；Agent 的判断写进 `*_note` 或 `evidence`，并标注为推断。
3. **证据留痕**：情绪类型判断必须记录 `evidence`（用户原话或行为）。
4. **授权才持久化**：情绪对话及其推断出的画像默认均不持久化；只有用户明确同意保存指定内容时才保存。
5. **闸门状态优先**：`screening_passed` 为 false、`hard_closed` 为 true、`weight_setpoint_reached` 为 true 时，任何方案生成前先读对应规则。
6. **毕业机制**：`current_stage` 为 `long_term_maintenance` 时，主动询问是否降低记录频率。
7. **可导出可删除**：用户要求时导出完整 JSON 或删除指定字段/全部数据，并确认执行结果。
8. **不上传**：本档案不得提交到公开仓库或第三方位置。
