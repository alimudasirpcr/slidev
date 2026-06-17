# n8n Modular Sub-Workflow System

## Overview

This project uses a **modular, plug-and-play architecture** where each sub-workflow is a standalone, reusable module that does ONE specific task well. The main orchestrator workflow calls these sub-workflows via n8n's **Execute Workflow** node.

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                PR Approval Orchestrator (Modular)                   │
│                                                                     │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐     │
│  │  Poll PRs │───▶│ Claim PR │───▶│Validate  │───▶│Compute   │     │
│  │  (5 min)  │    │ (SW)     │    │PR Data   │    │Rule Facts│     │
│  └──────────┘    └──────────┘    │(SW)      │    └──────────┘     │
│                                  └──────────┘         │           │
│                                                       ▼           │
│                                               ┌──────────┐        │
│                                               │LLM Check-│        │
│                                               │list (SW) │        │
│                                               └──────────┘        │
│                                                       │           │
│                              ┌────────────────────────┤           │
│                              │ Auto-Approve?          │           │
│                              └────┬──────────────┬─────┘           │
│                                   │ YES          │ NO               │
│                                   ▼              ▼                 │
│                          ┌──────────┐   ┌──────────┐              │
│                          │Record    │   │Route     │              │
│                          │Auto-     │   │Approval  │              │
│                          │Approval  │   │Level(SW) │              │
│                          │(SW)      │   └────┬─────┘              │
│                          └──────────┘        │                    │
│                                              ▼                    │
│                                      ┌──────────┐                │
│                                      │Send      │                │
│                                      │Approval  │                │
│                                      │Email(SW) │                │
│                                      └────┬─────┘                │
│                                           │                      │
│                                           ▼                      │
│                                      ┌──────────┐                │
│                                      │Record    │                │
│                                      │Manager   │                │
│                                      │Decision  │                │
│                                      │(SW)      │                │
│                                      └──────────┘                │
└─────────────────────────────────────────────────────────────────┘
```

---

## Sub-Workflow Modules

### 1. SW - ERP API Helper (`erp-api-helper.json`)
**Purpose:** Generic module to make any ERP API call (GET, POST, PATCH, PUT, DELETE)

**Input (via webhook body):**
```json
{
  "method": "POST",
  "endpoint": "/api/v1/purchase-requisitions",
  "body": { ... },
  "query_params": { "status": "SUBMITTED" },
  "headers": { "X-Custom": "value" },
  "erp_base_url": "http://host.docker.internal:8000",
  "erp_api_key": "erp-api-key-2026-secret"
}
```

**Output:**
```json
{
  "success": true,
  "status_code": 200,
  "data": { ... },
  "timestamp": "2026-06-16T10:00:00.000Z"
}
```

**Reuse:** Any workflow that needs ERP API access can call this module. Change `erp_base_url` and `erp_api_key` to point to any ERP.

---

### 2. SW - PR Data Validator (`pr-data-validator.json`)
**Purpose:** Validates Purchase Requisition data against mandatory fields and custom rules

**Input (via webhook body):**
```json
{
  "pr_data": {
    "item_description": "Office Supplies",
    "qty": 100,
    "unit": "pcs",
    "required_by": "2026-07-01",
    "delivery_site": "Warehouse A",
    "requested_by": "John Doe",
    "business_justification": "Quarterly restock",
    "quotes_attached": true,
    "estimated_cost": 5000
  },
  "validation_rules": [
    { "field": "qty", "condition": "min_value", "value": 1, "message": "Quantity must be positive" }
  ]
}
```

**Output:**
```json
{
  "success": true,
  "valid": true,
  "complete": true,
  "errors": [],
  "warnings": [],
  "facts": {
    "item_description_present": true,
    "qty_present": true,
    "qty": 100,
    "business_justification_present": true,
    "sourcing_proof_provided": true,
    "estimated_cost": 5000
  },
  "pr_number": "PR-001",
  "validated_at": "2026-06-16T10:00:00.000Z"
}
```

**Reuse:** Any workflow that needs to validate PR data. Custom rules can be passed dynamically.

---

### 3. SW - PR Claim Handler (`pr-claim-handler.json`)
**Purpose:** Claims a PR in the ERP to prevent duplicate processing

**Input (via webhook body):**
```json
{
  "pr_id": "PR-12345",
  "erp_base_url": "http://host.docker.internal:8000",
  "erp_api_key": "erp-api-key-2026-secret"
}
```

**Output:**
```json
{
  "success": true,
  "pr_id": "PR-12345",
  "claimed": true,
  "already_claimed_by_other": false,
  "claim_details": { ... },
  "timestamp": "2026-06-16T10:00:00.000Z"
}
```

**Reuse:** Any workflow that processes PRs and needs to prevent race conditions.

---

### 4. SW - Approval Router (`approval-router.json`)
**Purpose:** Routes approval requests based on configurable amount thresholds

**Input (via webhook body):**
```json
{
  "amount": 15000,
  "currency": "USD",
  "document_type": "pr",
  "custom_thresholds": {
    "high_value": 10000,
    "mid_value": 1000
  }
}
```

**Output:**
```json
{
  "success": true,
  "amount": 15000,
  "currency": "USD",
  "approval_level": "HIGH_VALUE",
  "approval_type": "dual_approval",
  "required_approvers": ["senior_manager", "finance_director"],
  "thresholds_used": { "high_value": 10000, "mid_value": 1000 },
  "needs_erp_approval": true
}
```

**Reuse:** Works for PRs, POs, invoices — any document that needs tiered approval routing. Thresholds are configurable per call.

---

### 5. SW - Email Notifier (`email-notifier.json`)
**Purpose:** Generic email notification module with support for regular emails and approval request emails (Send & Wait)

**Input (via webhook body):**
```json
{
  "to": "manager@company.com",
  "subject": "PR Approval Required: PR-001",
  "body": "Please review PR-001...",
  "email_type": "approval_request",
  "document_type": "pr",
  "document_number": "PR-001",
  "from": "procurement@smartapps.om",
  "template_data": { "name": "John", "amount": 5000 },
  "approval_link": "http://localhost:5678/approve/pr-001"
}
```

**Email Types:**
- `notification` — Regular one-way email
- `approval_request` — Send & Wait email that pauses the workflow until manager responds
- `alert` — Priority alert email
- `status_update` — Status update email

**Reuse:** Any workflow that needs to send emails. Template data substitution supported.

---

### 6. SW - LLM Checklist Evaluator (`llm-checklist-evaluator.json`)
**Purpose:** Uses Ollama LLM to evaluate compliance against configurable rules

**Input (via webhook body):**
```json
{
  "facts": {
    "qty_present": true,
    "unit_present": true,
    "business_justification_present": true,
    "sourcing_proof_provided": true
  },
  "rules": "A PR is COMPLETE if all mandatory fields are present...",
  "data": {
    "business_justification": "Quarterly restock for production line"
  },
  "llm_model": "qwen2.5-coder:7b"
}
```

**Output:**
```json
{
  "success": true,
  "complete": true,
  "missing_requirements": [],
  "reason": "All mandatory fields are present and justification is clear",
  "confidence": 0.95,
  "details": {
    "satisfied_rules": ["qty_present", "unit_present", "business_justification_present", "sourcing_proof_provided"],
    "failed_rules": []
  },
  "evaluated_at": "2026-06-16T10:00:00.000Z"
}
```

**Reuse:** Any workflow that needs LLM-based compliance or completeness checking. Rules and facts are fully configurable per call.

---

### 7. SW - PR Decision Recorder (`pr-decision-recorder.json`)
**Purpose:** Records approval/rejection decisions back to the ERP

**Input (via webhook body):**
```json
{
  "pr_id": "PR-12345",
  "decision": "approved",
  "decided_by": "auto-approval",
  "comments": "Auto-approved: checklist complete",
  "checklist_result": { "complete": true, "missingRequirements": [] }
}
```

**Output:**
```json
{
  "success": true,
  "pr_id": "PR-12345",
  "decision": "approved",
  "decided_by": "auto-approval",
  "erp_response": { ... },
  "recorded_at": "2026-06-16T10:00:00.000Z"
}
```

**Reuse:** Any workflow that needs to record a PR decision (auto-approval, manager approval, rejection, etc.)

---

## How to Import and Set Up

### Step 1: Import Sub-Workflows
Import each sub-workflow JSON file into n8n **first** (before the orchestrator):

1. Open n8n at `http://localhost:5678`
2. Go to **Workflows** → **Import from File**
3. Import these files in order:
   - `local-files/erp-api-helper.json`
   - `local-files/pr-data-validator.json`
   - `local-files/pr-claim-handler.json`
   - `local-files/approval-router.json`
   - `local-files/email-notifier.json`
   - `local-files/llm-checklist-evaluator.json`
   - `local-files/pr-decision-recorder.json`

### Step 2: Note the Workflow IDs
After importing each sub-workflow, note the **workflow ID** assigned by n8n. You'll need these for the orchestrator.

### Step 3: Import the Orchestrator
1. Import `purchase-request-approval-modular.json`
2. In each **Execute Workflow** node (marked with ⚡), update the **Workflow ID** to match the imported sub-workflow IDs from Step 2

### Step 4: Activate Sub-Workflows First
Activate all sub-workflows before activating the orchestrator. The sub-workflows need to be active (or at least published) so they can be called via Execute Workflow.

---

## Comparison: Original vs Modular

| Aspect | Original (Monolithic) | Modular (New) |
|--------|----------------------|----------------|
| Structure | Single large workflow | 1 orchestrator + 7 sub-workflows |
| Reusability | None — logic is embedded | Each module can be reused independently |
| Testing | Test entire workflow | Test each module independently |
| Configuration | Hardcoded URLs/keys | Environment variables + dynamic input |
| Approval routing | None (just auto/manual) | Tiered: auto/manager/dual based on amount |
| Validation | Facts computed inline | Standalone validator with custom rules |
| Email | Single fixed email | Configurable type (notification/approval/alert) |
| Maintenance | Change one big file | Update individual modules |

---

## File Locations

| File | Location | Purpose |
|------|----------|---------|
| Orchestrator | `purchase-request-approval-modular.json` | Main workflow |
| ERP API Helper | `subworkflows/erp-api-helper.json` | Generic ERP API calls |
| PR Validator | `subworkflows/pr-data-validator.json` | PR data validation |
| PR Claim Handler | `subworkflows/pr-claim-handler.json` | Claim PRs to prevent duplicates |
| Approval Router | `subworkflows/approval-router.json` | Route approval by amount tier |
| Email Notifier | `subworkflows/email-notifier.json` | Send various email types |
| LLM Evaluator | `subworkflows/llm-checklist-evaluator.json` | Ollama-based compliance check |
| PR Decision Recorder | `subworkflows/pr-decision-recorder.json` | Record decisions in ERP |

All sub-workflows are also available in `local-files/` for n8n container access.

---

## Backup

All original workflow files are backed up at:
`backups/backup-2026-06-16_102612/`

---

## Environment Variables

The workflows use these environment variables (configured in docker-compose.yml):

- `ERP_BASE_URL` — ERP backend URL (default: `http://host.docker.internal:8000`)
- `ERP_API_KEY` — ERP API key (default: `erp-api-key-2026-secret`)
- `N8N_API_KEY` — n8n REST API key
- `NODE_TLS_REJECT_UNAUTHORIZED` — Set to `0` for mail server TLS compatibility

## Credentials Referenced

- **Ollama Local** (`ollamaLocalCred01`) — For LLM checklist evaluation
- **Smartapps Mail** (`smtpSmartapps01`) — For email sending via SMTP