# Phase 1: Planning — VaultForm

**Status:** Completed
**Owner:** PM

## Product Vision

VaultForm is a privacy-first form builder that provides zero-knowledge E2E encryption for all form responses. Unlike Google Forms or Typeform, the server never sees plaintext data.

## Target Market

- Privacy-conscious businesses (healthcare, legal, finance)
- GDPR/HIPAA compliance-required organizations
- Security researchers and privacy advocates
- Any user who values data sovereignty

## User Stories

### Form Creator
- [ ] As a creator, I can sign up and log in with email/password
- [ ] As a creator, I can create a new form with a title and description
- [ ] As a creator, I can add fields (text, email, select, checkbox, file)
- [ ] As a creator, I can reorder and delete fields
- [ ] As a creator, I can publish/unpublish a form
- [ ] As a creator, I can share a public link to my form
- [ ] As a creator, I can view decrypted responses in my dashboard
- [ ] As a creator, I can export responses to CSV

### Form Respondent
- [ ] As a respondent, I can access a form via public link
- [ ] As a respondent, I can fill out and submit a form
- [ ] As a respondent, I know my data is encrypted before submission

## Revenue Model

| Plan | Price | Forms | Responses/mo | Features |
|------|-------|-------|-------------|----------|
| Free | $0 | 3 | 100 | Basic fields, E2E encryption |
| Pro | $9/mo | Unlimited | 10,000 | Custom branding, webhooks, file upload |
| Business | $29/mo | Unlimited | Unlimited | Team sharing, API access, priority support |

## Gate Criteria — PASSED
- [x] Business owner approval
- [x] User stories cover MVP scope
- [x] Technical feasibility confirmed
