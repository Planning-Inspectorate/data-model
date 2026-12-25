export const ADDRESS_TYPE = {
  CONTACT: 'contact',
  NEIGHBOURING: 'neighbouring',
  ORGANISATION: 'organisation',
  SITE: 'site',
} as const;

export const APPEAL_GROUP_C_CASE_TYPE = {
  ENV: 'ENV',
  G: 'G',
  HH: 'HH',
  HR: 'HR',
  L: 'L',
  Q: 'Q',
  TPO: 'TPO',
  TRN: 'TRN',
} as const;

export const APPEAL_HAS_CASE_DECISION_OUTCOME = {
  ALLOWED: 'allowed',
  DISMISSED: 'dismissed',
  INVALID: 'invalid',
  SPLIT_DECISION: 'split_decision',
} as const;

export const APPEAL_HAS_CASE_STATUS = {
  ASSIGN_CASE_OFFICER: 'assign_case_officer',
  AWAITING_EVENT: 'awaiting_event',
  AWAITING_TRANSFER: 'awaiting_transfer',
  CLOSED: 'closed',
  CLOSED_OPENED_IN_ERROR: 'closed_opened_in_error',
  COMPLETE: 'complete',
  EVENT: 'event',
  INVALID: 'invalid',
  ISSUE_DETERMINATION: 'issue_determination',
  LPA_QUESTIONNAIRE: 'lpa_questionnaire',
  NOTICE_WITHDRAWN: 'notice_withdrawn',
  READY_TO_START: 'ready_to_start',
  TRANSFERRED: 'transferred',
  VALIDATION: 'validation',
  WITHDRAWN: 'withdrawn',
} as const;

export const APPEAL_HAS_CASE_TYPE = {
  D: 'D',
  Z: 'Z',
  ZA: 'ZA',
  ZP: 'ZP',
} as const;

export const APPEAL_HAS_TYPE_OF_PLANNING_APPLICATION = {
  ADVERTISEMENT: 'advertisement',
  FULL_APPEAL: 'full-appeal',
  HOUSEHOLDER_PLANNING: 'householder-planning',
  LAWFUL_DEVELOPMENT_CERTIFICATE: 'lawful-development-certificate',
  LISTED_BUILDING: 'listed-building',
  MINOR_COMMERCIAL_DEVELOPMENT: 'minor-commercial-development',
  OUTLINE_PLANNING: 'outline-planning',
  PERMISSION_IN_PRINCIPLE: 'permission-in-principle',
  PRIOR_APPROVAL: 'prior-approval',
  REMOVAL_OR_VARIATION_OF_CONDITIONS: 'removal-or-variation-of-conditions',
  RESERVED_MATTERS: 'reserved-matters',
} as const;

export const APPEAL_S_78_CASE_TYPE = {
  C: 'C',
  F: 'F',
  G: 'G',
  H: 'H',
  W: 'W',
  X: 'X',
  Y: 'Y',
} as const;

export const APPEAL_UNDER_ACT_SECTION = {
  EXISTING_DEVELOPMENT: 'existing-development',
  PROPOSED_CHANGES_TO_A_LISTED_BUILDING: 'proposed-changes-to-a-listed-building',
  PROPOSED_USE_OF_A_DEVELOPMENT: 'proposed-use-of-a-development',
} as const;

export const APPEAL_ALLOCATION_LEVEL = {
  A: 'A',
  B: 'B',
  C: 'C',
  D: 'D',
  E: 'E',
  F: 'F',
  G: 'G',
  H: 'H',
} as const;

export const APPEAL_APPELLANT_PROCEDURE_PREFERENCE = {
  HEARING: 'hearing',
  INQUIRY: 'inquiry',
  WRITTEN: 'written',
} as const;

export const APPEAL_APPLICATION_DECISION = {
  GRANTED: 'granted',
  NOT_RECEIVED: 'not_received',
  REFUSED: 'refused',
} as const;

export const APPEAL_APPLICATION_MADE_UNDER_ACT_SECTION = {
  EXISTING_DEVELOPMENT: 'existing-development',
  PROPOSED_CHANGES_TO_A_LISTED_BUILDING: 'proposed-changes-to-a-listed-building',
  PROPOSED_USE_OF_A_DEVELOPMENT: 'proposed-use-of-a-development',
} as const;

export const APPEAL_APPLICATION_PART_OR_WHOLE_DEVELOPMENT = {
  ALL_OF_THE_DEVELOPMENT: 'all-of-the-development',
  PART_OF_THE_DEVELOPMENT: 'part-of-the-development',
} as const;

export const APPEAL_CASE_DECISION_OUTCOME = {
  ALLOWED: 'allowed',
  DISMISSED: 'dismissed',
  INVALID: 'invalid',
  NOTICE_QUASHED: 'notice_quashed',
  NOTICE_UPHELD: 'notice_upheld',
  NOTICE_VARIED_AND_UPHELD: 'notice_varied_and_upheld',
  PLANNING_PERMISSION_GRANTED: 'planning_permission_granted',
  QUASHED_ON_LEGAL_GROUNDS: 'quashed_on_legal_grounds',
  SPLIT_DECISION: 'split_decision',
} as const;

export const APPEAL_CASE_PROCEDURE = {
  HEARING: 'hearing',
  INQUIRY: 'inquiry',
  WRITTEN: 'written',
  WRITTEN_PART_1: 'writtenPart1',
  WRITTEN_PART_2: 'writtenPart2',
} as const;

export const APPEAL_CASE_STAGE = {
  APPEAL_DECISION: 'appeal-decision',
  APPELLANT_CASE: 'appellant-case',
  CANCELLATION: 'cancellation',
  COSTS: 'costs',
  EVIDENCE: 'evidence',
  FINAL_COMMENTS: 'final-comments',
  INTERNAL: 'internal',
  LPA_QUESTIONNAIRE: 'lpa-questionnaire',
  STATEMENTS: 'statements',
  THIRD_PARTY_COMMENTS: 'third-party-comments',
  WITNESSES: 'witnesses',
} as const;

export const APPEAL_CASE_STATUS = {
  ASSIGN_CASE_OFFICER: 'assign_case_officer',
  AWAITING_EVENT: 'awaiting_event',
  AWAITING_TRANSFER: 'awaiting_transfer',
  CLOSED: 'closed',
  CLOSED_OPENED_IN_ERROR: 'closed_opened_in_error',
  COMPLETE: 'complete',
  EVENT: 'event',
  EVIDENCE: 'evidence',
  FINAL_COMMENTS: 'final_comments',
  INVALID: 'invalid',
  ISSUE_DETERMINATION: 'issue_determination',
  LPA_QUESTIONNAIRE: 'lpa_questionnaire',
  NOTICE_WITHDRAWN: 'notice_withdrawn',
  READY_TO_START: 'ready_to_start',
  STATEMENTS: 'statements',
  TRANSFERRED: 'transferred',
  VALIDATION: 'validation',
  WITHDRAWN: 'withdrawn',
  WITNESSES: 'witnesses',
} as const;

export const APPEAL_CASE_SUB_TYPE = {
  AFFORDABLE_HOUSING: 'affordable_housing',
  ANTI_POLLUTION_WORKS_NOTICE: 'anti_pollution_works_notice',
  CONTAMINATED_LAND: 'contaminated_land',
  ENVIRONMENTAL_LIABILITY: 'environmental_liability',
  ENVIRONMENTAL_PERMITTING: 'environmental_permitting',
  HAZARDOUS_SUBSTANCES: 'hazardous_substances',
  MARINE_LICENSING: 'marine_licensing',
  S_78_MINERALS: 's78_minerals',
  SILAGE_AND_SLURRY: 'silage_and_slurry',
  SSSI: 'sssi',
  WASTE_CARRIERS: 'waste_carriers',
  WATER_ABSTRACTION: 'water_abstraction',
} as const;

export const APPEAL_CASE_TYPE = {
  C: 'C',
  D: 'D',
  ENV: 'ENV',
  F: 'F',
  G: 'G',
  H: 'H',
  HH: 'HH',
  HR: 'HR',
  L: 'L',
  Q: 'Q',
  S: 'S',
  TPO: 'TPO',
  TRN: 'TRN',
  V: 'V',
  W: 'W',
  X: 'X',
  Y: 'Y',
  Z: 'Z',
  ZA: 'ZA',
  ZP: 'ZP',
} as const;

export const APPEAL_CASE_VALIDATION_OUTCOME = {
  INCOMPLETE: 'incomplete',
  INVALID: 'invalid',
  VALID: 'valid',
} as const;

export const APPEAL_DEVELOPMENT_TYPE = {
  CHANGE_OF_USE: 'change-of-use',
  HOUSEHOLDER: 'householder',
  MAJOR_DWELLINGS: 'major-dwellings',
  MAJOR_INDUSTRY_STORAGE: 'major-industry-storage',
  MAJOR_OFFICES: 'major-offices',
  MAJOR_RETAIL_SERVICES: 'major-retail-services',
  MAJOR_TRAVELLER_CARAVAN: 'major-traveller-caravan',
  MINERAL_WORKINGS: 'mineral-workings',
  MINOR_DWELLINGS: 'minor-dwellings',
  MINOR_INDUSTRY_STORAGE: 'minor-industry-storage',
  MINOR_OFFICES: 'minor-offices',
  MINOR_RETAIL_SERVICES: 'minor-retail-services',
  MINOR_TRAVELLER_CARAVAN: 'minor-traveller-caravan',
  OTHER_MAJOR: 'other-major',
  OTHER_MINOR: 'other-minor',
} as const;

export const APPEAL_DISCONTINUANCE_NOTICE_SERVED_REASON = {
  DANGER_TO_MEMBERS_OF_THE_PUBLIC: 'danger-to-members-of-the-public',
  OTHER: 'other',
  RISK_OF_INJURY_TO_THE_AMENITY_OF_LOCALITY: 'risk-of-injury-to-the-amenity-of-locality',
} as const;

export const APPEAL_DOCUMENT_TYPE = {
  ADDITIONAL_DOCUMENTS_LPA: 'additionalDocumentsLPA',
  APPEAL_NOTIFICATION: 'appealNotification',
  APPELLANT_CASE: 'appellantCase',
  APPELLANT_CASE_CORRESPONDENCE: 'appellantCaseCorrespondence',
  APPELLANT_CASE_WITHDRAWAL_LETTER: 'appellantCaseWithdrawalLetter',
  APPELLANT_COSTS_APPLICATION: 'appellantCostsApplication',
  APPELLANT_COSTS_CORRESPONDENCE: 'appellantCostsCorrespondence',
  APPELLANT_COSTS_DECISION_LETTER: 'appellantCostsDecisionLetter',
  APPELLANT_COSTS_WITHDRAWAL: 'appellantCostsWithdrawal',
  APPELLANT_FINAL_COMMENT: 'appellantFinalComment',
  APPELLANT_PROOF_OF_EVIDENCE: 'appellantProofOfEvidence',
  APPELLANT_STATEMENT: 'appellantStatement',
  APPELLANT_WITNESSES_EVIDENCE: 'appellantWitnessesEvidence',
  APPLICATION_DECISION_LETTER: 'applicationDecisionLetter',
  ARTICLE_4_DIRECTION: 'article4Direction',
  CASE_DECISION_LETTER: 'caseDecisionLetter',
  CHANGED_DESCRIPTION: 'changedDescription',
  COMMUNITY_INFRASTRUCTURE_LEVY: 'communityInfrastructureLevy',
  CONSERVATION_DOCUMENTS: 'conservationDocuments',
  CONSERVATION_MAP: 'conservationMap',
  CONSULTATION_RESPONSES: 'consultationResponses',
  CROSS_TEAM_CORRESPONDENCE: 'crossTeamCorrespondence',
  DEFINITIVE_MAP_AND_STATEMENT_EXTRACT: 'definitiveMapAndStatementExtract',
  DEFINITIVE_MAP_STATEMENT: 'definitiveMapStatement',
  DELEGATED_REPORT: 'delegatedReport',
  DESIGN_ACCESS_STATEMENT: 'designAccessStatement',
  DESIGN_ACCESS_STATEMENT_LPA: 'designAccessStatementLPA',
  DEVELOPMENT_PLAN_POLICIES: 'developmentPlanPolicies',
  DISCONTINUANCE_NOTICE: 'discontinuanceNotice',
  EIA_ENVIRONMENTAL_STATEMENT: 'eiaEnvironmentalStatement',
  EIA_ENVIRONMENTAL_STATEMENT_APPELLANT: 'eiaEnvironmentalStatementAppellant',
  EIA_SCOPING_OPINION: 'eiaScopingOpinion',
  EIA_SCREENING_DIRECTION: 'eiaScreeningDirection',
  EIA_SCREENING_OPINION: 'eiaScreeningOpinion',
  EMERGING_PLAN: 'emergingPlan',
  ENFORCEMENT_LIST: 'enforcementList',
  ENFORCEMENT_NOTICE: 'enforcementNotice',
  ENFORCEMENT_NOTICE_PLAN: 'enforcementNoticePlan',
  ENVIRONMENTAL_ASSESSMENT: 'environmentalAssessment',
  GENERAL_SUPPORTING: 'generalSupporting',
  GROUND_A_FEE_RECEIPT: 'groundAFeeReceipt',
  GROUND_A_SUPPORTING: 'groundASupporting',
  GROUND_B_SUPPORTING: 'groundBSupporting',
  GROUND_C_SUPPORTING: 'groundCSupporting',
  GROUND_D_SUPPORTING: 'groundDSupporting',
  GROUND_E_SUPPORTING: 'groundESupporting',
  GROUND_F_SUPPORTING: 'groundFSupporting',
  GROUND_G_SUPPORTING: 'groundGSupporting',
  GROUND_H_SUPPORTING: 'groundHSupporting',
  GROUND_I_SUPPORTING: 'groundISupporting',
  GROUND_J_SUPPORTING: 'groundJSupporting',
  GROUND_K_SUPPORTING: 'groundKSupporting',
  HEARING_PROCESS: 'hearingProcess',
  HISTORIC_ENGLAND_CONSULTATION: 'historicEnglandConsultation',
  INQUIRY_CORE: 'inquiryCore',
  INQUIRY_POST_EVENT: 'inquiryPostEvent',
  INSPECTOR_CORRESPONDENCE: 'inspectorCorrespondence',
  INTERESTED_PARTY_COMMENT: 'interestedPartyComment',
  LOCAL_DEVELOPMENT_ORDER: 'localDevelopmentOrder',
  LPA_CASE_CORRESPONDENCE: 'lpaCaseCorrespondence',
  LPA_COSTS_APPLICATION: 'lpaCostsApplication',
  LPA_COSTS_CORRESPONDENCE: 'lpaCostsCorrespondence',
  LPA_COSTS_DECISION_LETTER: 'lpaCostsDecisionLetter',
  LPA_COSTS_WITHDRAWAL: 'lpaCostsWithdrawal',
  LPA_ENFORCEMENT_NOTICE: 'lpaEnforcementNotice',
  LPA_ENFORCEMENT_NOTICE_PLAN: 'lpaEnforcementNoticePlan',
  LPA_ENFORCEMENT_NOTICE_WITHDRAWAL: 'lpaEnforcementNoticeWithdrawal',
  LPA_FINAL_COMMENT: 'lpaFinalComment',
  LPA_PROOF_OF_EVIDENCE: 'lpaProofOfEvidence',
  LPA_QUESTIONNAIRE: 'lpaQuestionnaire',
  LPA_STATEMENT: 'lpaStatement',
  LPA_WITNESSES_EVIDENCE: 'lpaWitnessesEvidence',
  MAIN_PARTY_CORRESPONDENCE: 'mainPartyCorrespondence',
  NEW_PLANS_DRAWINGS: 'newPlansDrawings',
  NOTICE_WITHDRAWAL: 'noticeWithdrawal',
  ORIGINAL_APPLICATION_FORM: 'originalApplicationForm',
  OTHER_NEW_DOCUMENTS: 'otherNewDocuments',
  OTHER_PARTY_REPRESENTATIONS: 'otherPartyRepresentations',
  OTHER_RELEVANT_MATTERS: 'otherRelevantMatters',
  OTHER_RELEVANT_POLICIES: 'otherRelevantPolicies',
  OWNERSHIP_CERTIFICATE: 'ownershipCertificate',
  PLAN_SHOWING_EXTENT_OF_ORDER: 'planShowingExtentOfOrder',
  PLANNING_CONTRAVENTION_NOTICE: 'planningContraventionNotice',
  PLANNING_OBLIGATION: 'planningObligation',
  PLANNING_OFFICER_REPORT: 'planningOfficerReport',
  PLANNING_PERMISSION: 'planningPermission',
  PLANS_DRAWINGS: 'plansDrawings',
  PLANS_DRAWINGS_LPA: 'plansDrawingsLPA',
  PRIOR_CORRESPONDENCE_WITH_PINS: 'priorCorrespondenceWithPINS',
  RELATED_APPLICATIONS: 'relatedApplications',
  RULE_6_PROOF_OF_EVIDENCE: 'rule6ProofOfEvidence',
  RULE_6_STATEMENT: 'rule6Statement',
  RULE_6_WITNESSES_EVIDENCE: 'rule6WitnessesEvidence',
  STATEMENT_COMMON_GROUND: 'statementCommonGround',
  STOP_NOTICE: 'stopNotice',
  SUPPLEMENTARY_PLANNING: 'supplementaryPlanning',
  TREE_PRESERVATION_PLAN: 'treePreservationPlan',
  UNCATEGORISED: 'uncategorised',
  WHO_NOTIFIED: 'whoNotified',
  WHO_NOTIFIED_LETTER_TO_NEIGHBOURS: 'whoNotifiedLetterToNeighbours',
  WHO_NOTIFIED_PRESS_ADVERT: 'whoNotifiedPressAdvert',
  WHO_NOTIFIED_SITE_NOTICE: 'whoNotifiedSiteNotice',
} as const;

export const APPEAL_EIA_DEVELOPMENT_DESCRIPTION = {
  AGRICULTURE_AQUACULTURE: 'agriculture-aquaculture',
  CHANGE_EXTENSIONS: 'change-extensions',
  CHEMICAL_INDUSTRY: 'chemical-industry',
  ENERGY_INDUSTRY: 'energy-industry',
  EXTRACTIVE_INDUSTRY: 'extractive-industry',
  FOOD_INDUSTRY: 'food-industry',
  INFRASTRUCTURE_PROJECTS: 'infrastructure-projects',
  MINERAL_INDUSTRY: 'mineral-industry',
  OTHER_PROJECTS: 'other-projects',
  PRODUCTION_PROCESSING_OF_METALS: 'production-processing-of-metals',
  RUBBER_INDUSTRY: 'rubber-industry',
  TEXTILE_INDUSTRIES: 'textile-industries',
  TOURISM_LEISURE: 'tourism-leisure',
} as const;

export const APPEAL_EIA_ENVIRONMENTAL_IMPACT_SCHEDULE = {
  SCHEDULE_1: 'schedule-1',
  SCHEDULE_2: 'schedule-2',
} as const;

export const APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES = {
  CLOSURE_NOTICE: 'closure_notice',
  CONDITIONS_ATTACHED_TO_A_PERMIT: 'conditions_attached_to_a_permit',
  DECISION_TO_IMPOSE_CONDITIONS_BY_REGULATOR: 'decision_to_impose_conditions_by_regulator',
  DEEMED_REFUSAL: 'deemed_refusal',
  DEEMED_WITHDRAWAL: 'deemed_withdrawal',
  ENFORCEMENT_NOTICE: 'enforcement_notice',
  FLOOD_RISK_ACTIVITY: 'flood_risk_activity',
  PROHIBITION_NOTICE: 'prohibition_notice',
  REFUSAL_OF_A_PERMIT: 'refusal_of_a_permit',
  REVOCATION_NOTICE: 'revocation_notice',
  SUSPENSION_NOTICE: 'suspension_notice',
} as const;

export const APPEAL_EVENT_STATUS = {
  CHANGE_OF_PROCEDURE: 'change_of_procedure',
  CONFIRMED: 'confirmed',
  IN_ABEYANCE: 'in_abeyance',
  LINK_TO_ENFORCEMENT: 'link_to_enforcement',
  NEW_RESCHEDULED: 'new_rescheduled',
  OFFERED: 'offered',
  PENDING: 'pending',
  POSTPONED: 'postponed',
  WITHDRAWN: 'withdrawn',
} as const;

export const APPEAL_EVENT_TYPE = {
  HEARING: 'hearing',
  HEARING_VIRTUAL: 'hearing_virtual',
  IN_HOUSE: 'in_house',
  INQUIRY: 'inquiry',
  INQUIRY_VIRTUAL: 'inquiry_virtual',
  PRE_INQUIRY: 'pre_inquiry',
  PRE_INQUIRY_VIRTUAL: 'pre_inquiry_virtual',
  SITE_VISIT_ACCESS_REQUIRED: 'site_visit_access_required',
  SITE_VISIT_ACCOMPANIED: 'site_visit_accompanied',
  SITE_VISIT_UNACCOMPANIED: 'site_visit_unaccompanied',
} as const;

export const APPEAL_INVALID_OR_INCOMPLETE_DETAILS = {
  CONTAINS_LINKS_TO_WEB_PAGES: 'Contains links to web pages',
  DUPLICATED_OR_REPEATED_COMMENT: 'Duplicated or repeated comment',
  INCLUDES_INFLAMMATORY_CONTENT: 'Includes inflammatory content',
  INCLUDES_PERSONAL_OR_MEDICAL_INFORMATION: 'Includes personal or medical information',
  NO_LIST_OF_SUGGESTED_CONDITIONS: 'No list of suggested conditions',
  NOT_RELEVANT_TO_THIS_APPEAL: 'Not relevant to this appeal',
  RECEIVED_AFTER_DEADLINE: 'Received after deadline',
  OTHER_REASON: 'other_reason',
} as const;

export const APPEAL_KNOWS_ALL_OWNERS = {
  NO: 'No',
  SOME: 'Some',
  YES: 'Yes',
} as const;

export const APPEAL_KNOWS_OTHER_OWNERS = {
  NO: 'No',
  SOME: 'Some',
  YES: 'Yes',
} as const;

export const APPEAL_LINKED_CASE_STATUS = {
  CHILD: 'child',
  LEAD: 'lead',
} as const;

export const APPEAL_LPA_PROCEDURE_PREFERENCE = {
  HEARING: 'hearing',
  INQUIRY: 'inquiry',
  WRITTEN: 'written',
} as const;

export const APPEAL_LPA_QUESTIONNAIRE_VALIDATION_OUTCOME = {
  COMPLETE: 'complete',
  INCOMPLETE: 'incomplete',
} as const;

export const APPEAL_NOTIFICATION_METHOD = {
  ADVERT: 'advert',
  LETTER: 'letter',
  NOT_NOTIFIED: 'not_notified',
  NOTICE: 'notice',
} as const;

export const APPEAL_ORIGIN = {
  CITIZEN: 'citizen',
  LPA: 'lpa',
  OGD: 'ogd',
  PINS: 'pins',
} as const;

export const APPEAL_REDACTED_STATUS = {
  NO_REDACTION_REQUIRED: 'no_redaction_required',
  NOT_REDACTED: 'not_redacted',
  REDACTED: 'redacted',
} as const;

export const APPEAL_REPRESENTATION_STATUS = {
  ARCHIVED: 'archived',
  AWAITING_REVIEW: 'awaiting_review',
  DRAFT: 'draft',
  INVALID: 'invalid',
  INVALID_INCOMPLETE: 'invalid_incomplete',
  PUBLISHED: 'published',
  REFERRED: 'referred',
  VALID: 'valid',
  WITHDRAWN: 'withdrawn',
} as const;

export const APPEAL_REPRESENTATION_TYPE = {
  COMMENT: 'comment',
  FINAL_COMMENT: 'final_comment',
  PROOFS_EVIDENCE: 'proofs_evidence',
  STATEMENT: 'statement',
} as const;

export const APPEAL_SOURCE = {
  CITIZEN: 'citizen',
  LPA: 'lpa',
} as const;

export const APPEAL_SOURCE_SYSTEM = {
  ACP: 'acp',
  BACK_OFFICE_APPEALS: 'back-office-appeals',
  HORIZON: 'horizon',
  SHAREPOINT: 'sharepoint',
} as const;

export const APPEAL_TYPE_OF_PLANNING_APPLICATION = {
  ADVERTISEMENT: 'advertisement',
  COMMUNITY_INFRASTRUCTURE_LEVY: 'community-infrastructure-levy',
  DISCONTINUANCE_NOTICE: 'discontinuance-notice',
  ENVIRONMENTAL: 'environmental',
  FULL_APPEAL: 'full-appeal',
  HEDGEROWS_APPEAL: 'hedgerows-appeal',
  HIGH_HEDGE_APPEAL: 'high-hedge-appeal',
  HOUSEHOLDER_PLANNING: 'householder-planning',
  LAWFUL_DEVELOPMENT_CERTIFICATE: 'lawful-development-certificate',
  LISTED_BUILDING: 'listed-building',
  MINOR_COMMERCIAL_DEVELOPMENT: 'minor-commercial-development',
  OUTLINE_PLANNING: 'outline-planning',
  PERMISSION_IN_PRINCIPLE: 'permission-in-principle',
  PLANNING_OBLIGATION: 'planning-obligation',
  PRIOR_APPROVAL: 'prior-approval',
  REMOVAL_OR_VARIATION_OF_CONDITIONS: 'removal-or-variation-of-conditions',
  RESERVED_MATTERS: 'reserved-matters',
  TREE_PRESERVATION_ORDER: 'tree-preservation-order',
  TREE_REPLACEMENT_NOTICE: 'tree-replacement-notice',
} as const;

export const APPEAL_VIRUS_CHECK_STATUS = {
  AFFECTED: 'affected',
  NOT_SCANNED: 'not_scanned',
  SCANNED: 'scanned',
} as const;

export const APPLICATION_PHASE = {
  APPLICATION: 'Application',
  PRE_APPLICATION: 'Pre-application',
} as const;

export const APPLICATION_PHASE_ID = {
  APPLICATION: 'application',
  PRE_APPLICATION: 'pre-application',
} as const;

export const APPLICATION_STAGE = {
  ACCEPTED: 'Accepted',
  CONSULTATION: 'Consultation',
  FINAL_DECISION: 'Final decision',
  HEARING: 'Hearing',
  INQUIRY: 'Inquiry',
  PROCEDURE_CHOICE: 'Procedure choice',
  WRITTEN_REPRESENTATIONS: 'Written representations',
} as const;

export const APPLICATION_STATUS = {
  ACCEPTED: 'Accepted',
  APPLICATION_ON_HOLD_AWAITING_FURTHER_INFORMATION: 'Application on hold awaiting further information',
  CLOSED_INVALID: 'Closed - invalid',
  CLOSED_OPENED_IN_ERROR: 'Closed - opened in error',
  CONSULTATION_PERIOD_OPEN: 'Consultation period open',
  DECIDED: 'Decided',
  DECISION_AWAITED: 'Decision awaited',
  DECLINED_TO_DETERMINE: 'Declined to determine',
  HEARING_INQUIRY_DATE_SET: 'Hearing/Inquiry date set',
  INVALID: 'Invalid',
  NEW: 'New',
  REPORT_AWAITED: 'Report awaited',
  REPORT_SENT_TO_DECISION_BRANCH: 'Report sent to Decision Branch',
  WITHDRAWN: 'Withdrawn',
} as const;

export const APPLICATION_UPDATE_STATUS = {
  DRAFT: 'Draft',
  PUBLISHED: 'Published',
  UNPUBLISHED: 'Unpublished',
} as const;

export const APPLICATION_CATEGORY = {
  BUILDINGS_LESS_THAN_1000_SQUARE_METRES: 'Buildings less than 1000 square metres',
  BUILDINGS_OVER_1000_SQUARE_METRES: 'Buildings over 1000 square metres',
  CHANGE_OF_USE: 'Change of use',
  DEVELOPMENT_OF_A_SITE_ABOVE_1_HECTARE: 'Development of a site above 1 hectare',
  DEVELOPMENT_OF_A_SITE_LESS_THAN_1_HECTARE: 'Development of a site less than 1 hectare',
  DWELLINGS_NUMBERING_10_OR_MORE: 'Dwellings numbering 10 or more',
  DWELLINGS_NUMBERING_BETWEEN_1_AND_9: 'Dwellings numbering between 1 and 9',
  DWELLINGS_OF_0_5_HECTARE_OR_MORE: 'Dwellings of 0.5 hectare or more',
  DWELLINGS_OF_LESS_THAN_0_5_HECTARE: 'Dwellings of less than 0.5 hectare',
  LISTED_BUILDING_CONSENT_TO_ALTER_EXTEND: 'Listed building consent to alter/extend',
  LISTED_BUILDING_CONSENT_TO_DEMOLISH: 'Listed building consent to demolish',
  MAJOR_DEVELOPMENT: 'Major Development',
  MINERALS: 'Minerals',
  NON_MAJOR_DEVELOPMENT: 'Non-Major Development',
  OTHER: 'Other',
  RELEVANT_DEMOLITION: 'Relevant demolition',
  WASTE: 'Waste',
} as const;

export const APPLICATION_DECISION_OUTCOME = {
  APPROVED: 'Approved',
  APPROVED_WITH_CONDITIONS: 'Approved with conditions',
  REFUSED: 'Refused',
  WITHDRAWN: 'Withdrawn',
} as const;

export const APPLICATION_EIA_SCREENING_OUTCOME = {
  NOT_REQUIRED: 'not required',
  REQUIRED: 'required',
} as const;

export const APPLICATION_EMAIL_STATUS = {
  DELIVERED: 'Delivered',
  PERMANENT_FAILURE: 'Permanent failure',
  SENDING: 'Sending',
  TECHNICAL_FAILURE: 'Technical failure',
  TEMPORARY_FAILURE: 'Temporary failure',
} as const;

export const APPLICATION_PRE_APPLICATION_ADVICE_ID = {
  COUNCIL: 'council',
  NO: 'no',
  PINS: 'pins',
} as const;

export const APPLICATION_PROCEDURE = {
  HEARING: 'Hearing',
  INQUIRY: 'Inquiry',
  WRITTEN_REPRESENTATIONS: 'Written representations',
} as const;

export const APPLICATION_REPRESENTATION_STATUS = {
  ACCEPTED: 'Accepted',
  AWAITING_REVIEW: 'Awaiting review',
  REJECTED: 'Rejected',
  WITHDRAWN: 'Withdrawn',
} as const;

export const APPLICATION_REPRESENTED_CATEGORY = {
  CONSULTEES: 'Consultees',
  INTERESTED_PARTY: 'Interested party',
} as const;

export const APPLICATION_REPRESENTED_TYPE = {
  A_PERSON: 'A person',
  AN_ORGANISATION_OR_CHARITY_I_DO_NOT_WORK_OR_VOLUNTEER_FOR: 'An organisation or charity I do not work or volunteer for',
  AN_ORGANISATION_OR_CHARITY_I_WORK_OR_VOLUNTEER_FOR: 'An organisation or charity I work or volunteer for',
} as const;

export const APPLICATION_S_62_A_APPLICANT_TYPE_ID = {
  INDIVIDUAL: 'individual',
  ORGANISATION: 'organisation',
} as const;

export const APPLICATION_S_62_A_APPLICATION_CATEGORY = {
  MAJOR_DEVELOPMENT_BUILDINGS_OVER_1000_SQUARE_METRES: 'Major Development Buildings over 1000 square metres',
  MAJOR_DEVELOPMENT_DEVELOPMENT_OF_A_SITE_ABOVE_1_HECTARE: 'Major Development Development of a site above 1 hectare',
  MAJOR_DEVELOPMENT_DWELLINGS_NUMBERING_10_OR_MORE: 'Major Development Dwellings numbering 10 or more',
  MAJOR_DEVELOPMENT_DWELLINGS_OF_0_5_HECTARE_OR_MORE: 'Major Development Dwellings of 0.5 hectare or more',
  MAJOR_DEVELOPMENT_MINERALS: 'Major Development Minerals',
  MAJOR_DEVELOPMENT_OTHER: 'Major Development Other',
  MAJOR_DEVELOPMENT_WASTE: 'Major Development Waste',
  NON_MAJOR_DEVELOPMENT_BUILDINGS_LESS_THAN_1000_SQUARE_METRES: 'Non-Major Development Buildings less than 1000 square metres',
  NON_MAJOR_DEVELOPMENT_CHANGE_OF_USE: 'Non-Major Development Change of use',
  NON_MAJOR_DEVELOPMENT_DEVELOPMENT_OF_A_SITE_LESS_THAN_1_HECTARE: 'Non-Major Development Development of a site less than 1 hectare',
  NON_MAJOR_DEVELOPMENT_DWELLINGS_NUMBERING_BETWEEN_1_AND_9: 'Non-Major Development Dwellings numbering between 1 and 9',
  NON_MAJOR_DEVELOPMENT_DWELLINGS_OF_LESS_THAN_0_5_HECTARE: 'Non-Major Development Dwellings of less than 0.5 hectare',
  NON_MAJOR_DEVELOPMENT_LISTED_BUILDING_CONSENT_TO_ALTER_EXTEND: 'Non-Major Development Listed building consent to alter/extend',
  NON_MAJOR_DEVELOPMENT_LISTED_BUILDING_CONSENT_TO_DEMOLISH: 'Non-Major Development Listed building consent to demolish',
  NON_MAJOR_DEVELOPMENT_OTHER: 'Non-Major Development Other',
  NON_MAJOR_DEVELOPMENT_RELEVANT_DEMOLITION: 'Non-Major Development Relevant demolition',
} as const;

export const APPLICATION_S_62_A_APPLICATION_CATEGORY_ID = {
  MAJOR_BUILDINGS_OVER_1000_SQM: 'major-buildings-over-1000-sqm',
  MAJOR_DEVELOPMENT_SITE_1_HA_PLUS: 'major-development-site-1ha-plus',
  MAJOR_DWELLINGS_0_5_HA_PLUS: 'major-dwellings-0.5ha-plus',
  MAJOR_DWELLINGS_10_PLUS: 'major-dwellings-10-plus',
  MAJOR_MINERALS: 'major-minerals',
  MAJOR_OTHER: 'major-other',
  MAJOR_WASTE: 'major-waste',
  NON_MAJOR_BUILDINGS_UNDER_1000_SQM: 'non-major-buildings-under-1000-sqm',
  NON_MAJOR_CHANGE_OF_USE: 'non-major-change-of-use',
  NON_MAJOR_DEVELOPMENT_SITE_1_HA_LESS: 'non-major-development-site-1ha-less',
  NON_MAJOR_DWELLINGS_0_5_HA_LESS: 'non-major-dwellings-0.5ha-less',
  NON_MAJOR_DWELLINGS_1_9: 'non-major-dwellings-1-9',
  NON_MAJOR_LISTED_BUILDING_CONSENT_ALTER: 'non-major-listed-building-consent-alter',
  NON_MAJOR_LISTED_BUILDING_CONSENT_DEMOLISH: 'non-major-listed-building-consent-demolish',
  NON_MAJOR_OTHER: 'non-major-other',
  NON_MAJOR_RELEVANT_DEMOLITION: 'non-major-relevant-demolition',
} as const;

export const APPLICATION_S_62_A_APPLICATION_CLASSIFICATION = {
  MAJOR: 'Major',
  NON_MAJOR: 'Non-major',
} as const;

export const APPLICATION_S_62_A_APPLICATION_CLASSIFICATION_ID = {
  MAJOR: 'major',
  NON_MAJOR: 'non-major',
} as const;

export const APPLICATION_S_62_A_APPLICATION_DECISION_OUTCOME = {
  GRANTED_WITH_CONDITIONS: 'Granted with conditions',
  REFUSED: 'Refused',
} as const;

export const APPLICATION_S_62_A_APPLICATION_DECISION_OUTCOME_ID = {
  GRANTED_WITH_CONDITIONS: 'granted-with-conditions',
  REFUSED: 'refused',
} as const;

export const APPLICATION_S_62_A_APPLICATION_OUTCOME_TYPE = {
  DECISION: 'Decision',
  RECOMMENDATION: 'Recommendation',
} as const;

export const APPLICATION_S_62_A_APPLICATION_OUTCOME_TYPE_ID = {
  DECISION: 'decision',
  RECOMMENDATION: 'recommendation',
} as const;

export const APPLICATION_S_62_A_APPLICATION_PROCEDURE = {
  HEARING: 'Hearing',
  INQUIRY: 'Inquiry',
  WRITTEN_REPRESENTATIONS: 'Written representations',
} as const;

export const APPLICATION_S_62_A_APPLICATION_PROCEDURE_ID = {
  HEARING: 'hearing',
  WRITTEN_REPS: 'written-reps',
} as const;

export const APPLICATION_S_62_A_APPLICATION_SPECIALISM = {
  ARCHITECTURE_DESIGN: 'Architecture design',
  GYPSY_AND_TRAVELLER: 'Gypsy and traveller',
  HISTORIC_HERITAGE: 'Historic heritage',
  MINERALS: 'Minerals',
  RENEWABLE_ENERGY_WIND_FARMS: 'Renewable energy/ wind farms',
  SHOPPING: 'Shopping',
  TRANSPORT: 'Transport',
  TREE_PRESERVATION_ORDER: 'Tree preservation order',
  WASTE: 'Waste',
  WATER: 'Water',
} as const;

export const APPLICATION_S_62_A_APPLICATION_SPECIALISM_ID = {
  ARCHITECTURE_DESIGN: 'architecture-design',
  GYPSY_AND_TRAVELLER: 'gypsy-and-traveller',
  HISTORIC_HERITAGE: 'historic-heritage',
  MINERALS: 'minerals',
  RENEWABLE_ENERGY_WIND_FARMS: 'renewable-energy-wind-farms',
  SHOPPING: 'shopping',
  TRANSPORT: 'transport',
  TREE_PRESERVATION_ORDER: 'tree-preservation-order',
  WASTE: 'waste',
  WATER: 'water',
} as const;

export const APPLICATION_S_62_A_APPLICATION_STAGE = {
  CONSULTATION: 'Consultation',
  DECISION: 'Decision',
  HEARING: 'Hearing',
  PROCEDURE_DECISION: 'Procedure decision',
  VALIDATION: 'Validation',
  WRITTEN_REPRESENTATIONS: 'Written representations',
} as const;

export const APPLICATION_S_62_A_APPLICATION_STAGE_ID = {
  CONSULTATION: 'consultation',
  DECISION: 'decision',
  HEARING: 'hearing',
  PROCEDURE_DECISION: 'procedure-decision',
  VALIDATION: 'validation',
  WRITTEN_REPRESENTATIONS: 'written-representations',
} as const;

export const APPLICATION_S_62_A_APPLICATION_STATUS = {
  ADVICE_ISSUED: 'Advice issued',
  APPLICATION_ON_HOLD_AWAITING_FURTHER_INFORMATION: 'Application on hold awaiting further information',
  CHARGING_SCHEDULE_ISSUED: 'Charging schedule issued',
  CLOSED: 'Closed',
  CLOSED_INVALID: 'Closed - invalid',
  CLOSED_OPENED_IN_ERROR: 'Closed - opened in error',
  CONSULTATION_PERIOD_OPEN: 'Consultation period open',
  DECIDED: 'Decided',
  DECISION_AWAITED: 'Decision awaited',
  DECLINED_TO_DETERMINE: 'Declined to determine',
  HEARING_DATE_SET: 'Hearing date set',
  IN_PROGRESS: 'In progress',
  INVALID: 'Invalid',
  INVOICE_ISSUED: 'Invoice issued',
  LPA_COMMENTS_INVITED: 'LPA comments invited',
  NEW: 'New',
  PRE_NOTIFIED: 'Pre-notified',
  PROCEED_CONFIRMED_BY_APPLICANT: 'Proceed - confirmed by applicant',
  RECEIVED: 'Received',
  REDETERMINED: 'Redetermined',
  REPORT_AWAITED: 'Report awaited',
  REPORT_SENT_TO_DECISION_BRANCH: 'Report sent to decision branch',
  UNDER_HIGH_COURT_TEAM: 'Under High Court Team',
  VALIDATION: 'Validation',
  WITHDRAWN: 'Withdrawn',
} as const;

export const APPLICATION_S_62_A_APPLICATION_STATUS_ID = {
  ADVICE_ISSUED: 'advice-issued',
  CHARGING_SCHEDULE_ISSUED: 'charging-schedule-issued',
  CLOSED: 'closed',
  CLOSED_INVALID: 'closed-invalid',
  CLOSED_OPENED_IN_ERROR: 'closed-opened-in-error',
  CONSULTATION_PERIOD_OPEN: 'consultation-period-open',
  DECIDED: 'decided',
  DECISION_AWAITED: 'decision-awaited',
  DECLINED_TO_DETERMINE: 'declined-to-determine',
  HEARING_DATE_SET: 'hearing-date-set',
  IN_PROGRESS: 'in-progress',
  INVALID: 'invalid',
  INVOICE_ISSUED: 'invoice-issued',
  LPA_COMMENTS_INVITED: 'lpa-comments-invited',
  NEW: 'new',
  ON_HOLD: 'on-hold',
  PRE_NOTIFIED: 'pre-notified',
  PROCEED_CONFIRMED_BY_APPLICANT: 'proceed-confirmed-by-applicant',
  RECEIVED: 'received',
  REDETERMINED: 'redetermined',
  REPORT_AWAITED: 'report-awaited',
  REPORT_SENT_TO_DECISION_BRANCH: 'report-sent-to-decision-branch',
  UNDER_HIGH_COURT_TEAM: 'under-high-court-team',
  VALIDATION: 'validation',
  WITHDRAWN: 'withdrawn',
} as const;

export const APPLICATION_S_62_A_APPLICATION_SUB_TYPE = {
  LISTED_BUILDING_CONSENT_LBC: 'Listed building consent (LBC)',
  PLANNING_PERMISSION: 'Planning permission',
} as const;

export const APPLICATION_S_62_A_APPLICATION_SUB_TYPE_ID = {
  LISTED_BUILDING_CONSENT: 'listed-building-consent',
  PLANNING_PERMISSION: 'planning-permission',
} as const;

export const APPLICATION_S_62_A_APPLICATION_TYPE = {
  APPROVAL_OF_RESERVED_MATTERS_FOLLOWING_OUTLINE_APPROVAL: 'Approval of reserved matters following outline approval',
  OUTLINE_PLANNING_PERMISSION_WITH_ALL_MATTERS_RESERVED: 'Outline planning permission with all matters reserved',
  OUTLINE_PLANNING_PERMISSION_WITH_SOME_MATTERS_RESERVED: 'Outline planning permission with some matters reserved',
  PLANNING_PERMISSION: 'Planning permission',
  PLANNING_PERMISSION_AND_LISTED_BUILDING_CONSENT_LBC_FOR_ALTERATIONS_EXTENSION_OR_DEMOLITION_OF_A_LISTED_BUILDING: 'Planning permission and listed building consent (LBC) for alterations, extension or demolition of a listed building',
} as const;

export const APPLICATION_S_62_A_APPLICATION_TYPE_ID = {
  APPROVAL_OF_RESERVED_MATTERS: 'approval-of-reserved-matters',
  OUTLINE_PLANNING_PERMISSION_ALL_RESERVED: 'outline-planning-permission-all-reserved',
  OUTLINE_PLANNING_PERMISSION_SOME_RESERVED: 'outline-planning-permission-some-reserved',
  PLANNING_PERMISSION: 'planning-permission',
  PLANNING_PERMISSION_AND_LISTED_BUILDING_CONSENT: 'planning-permission-and-listed-building-consent',
} as const;

export const APPLICATION_S_62_A_INSPECTOR_BAND = {
  1: '1',
  2: '2',
  3: '3',
} as const;

export const APPLICATION_S_62_A_INSPECTOR_BAND_ID = {
  BAND_1: 'band-1',
  BAND_2: 'band-2',
  BAND_3: 'band-3',
} as const;

export const APPLICATION_S_62_A_SITE_AREA_ORIGINAL_UNIT_ID = {
  HECTARES: 'hectares',
  METRES_SQUARED: 'metres-squared',
} as const;

export const APPLICATION_S_62_A_SITE_VISIT_TYPE = {
  ACCESS_REQUIRED_SITE_VISIT_ARSV: 'Access required site visit (ARSV)',
  UNACCOMPANIED_SITE_VISIT_USV: 'Unaccompanied site visit (USV)',
} as const;

export const APPLICATION_S_62_A_SITE_VISIT_TYPE_ID = {
  ACCESS_REQUIRED: 'access-required',
  UNACCOMPANIED: 'unaccompanied',
} as const;

export const APPLICATION_SUB_TYPE = {
  LISTED_BUILDING_CONSENT_LBC: 'Listed building consent (LBC)',
  PLANNING_PERMISSION: 'Planning permission',
} as const;

export const APPLICATION_SUBMITTED_FOR = {
  MYSELF: 'Myself',
  ON_BEHALF_OF_ANOTHER_PERSON_OR_AN_ORGANISATION: 'On behalf of another person or an organisation',
} as const;

export const APPLICATION_SUBMITTED_RECEIVED_METHOD = {
  EMAIL: 'Email',
  IN_PERSON: 'In person',
  ONLINE: 'Online',
  PHONE: 'Phone',
  POST: 'Post',
} as const;

export const APPLICATION_TYPE = {
  APPROVAL_OF_RESERVED_MATTERS_FOLLOWING_OUTLINE_APPROVAL: 'Approval of reserved matters following outline approval',
  OUTLINE_PLANNING_PERMISSION_WITH_ALL_MATTERS_RESERVED: 'Outline planning permission with all matters reserved',
  OUTLINE_PLANNING_PERMISSION_WITH_SOME_MATTERS_RESERVED: 'Outline planning permission with some matters reserved',
  PLANNING_PERMISSION: 'Planning permission',
  PLANNING_PERMISSION_AND_LISTED_BUILDING_CONSENT_LBC_FOR_ALTERATIONS_EXTENSION_OR_DEMOLITION_OF_A_LISTED_BUILDING: 'Planning permission and listed building consent (LBC) for alterations, extension or demolition of a listed building',
} as const;

export const APPLICATION_WITHDRAWAL_REASON = {
  CHANGE_OF_OPINION: 'Change of opinion',
  MISTAKEN_SUBMISSION: 'Mistaken submission',
  MISUNDERSTANDING: 'Misunderstanding',
  PERSONAL_REASONS: 'Personal reasons',
} as const;

export const CASE_STAGE = {
  0: '0',
  ACCEPTANCE: 'acceptance',
  CORRESPONDENCE: 'correspondence',
  DECISION: 'decision',
  DEVELOPERS_APPLICATION: 'developers_application',
  DRAFT: 'draft',
  EXAMINATION: 'examination',
  POST_DECISION: 'post_decision',
  PRE_APPLICATION: 'pre-application',
  PRE_EXAMINATION: 'pre-examination',
  RECOMMENDATION: 'recommendation',
  WITHDRAWN: 'withdrawn',
} as const;

export const EVENT_LOCATION_TYPE = {
  HYBRID: 'hybrid',
  IN_PERSON: 'in_person',
  VIRTUAL: 'virtual',
} as const;

export const EVENT_TYPE = {
  EXAMINATION_HEARING: 'examination_hearing',
  GATEWAY_2_WORKSHOP: 'gateway_2_workshop',
  OTHER: 'other',
} as const;

export const EXAMINATION_OUTCOME = {
  SOUND: 'Sound',
  UNSOUND: 'Unsound',
} as const;

export const MESSAGE_EVENT_TYPE = {
  CREATE: 'Create',
  DELETE: 'Delete',
  PUBLISH: 'Publish',
  UNPUBLISH: 'Unpublish',
  UPDATE: 'Update',
} as const;

export const METHOD = {
  EMAIL: 'email',
  FAX: 'fax',
  MEETING: 'meeting',
  PHONE: 'phone',
  POST: 'post',
} as const;

export const NSIP_PROJECT_SOURCE_SYSTEM = {
  BACK_OFFICE_APPLICATIONS: 'back-office-applications',
  HORIZON: 'horizon',
} as const;

export const NSIP_CA_AND_TP_EVIDENCE = {
  AWAITING_SUBMISSION: 'awaiting_submission',
  NOT_APPLICABLE: 'not_applicable',
  SUBMITTED_BY_APPLICANT: 'submitted_by_applicant',
} as const;

export const NSIP_CASE_TYPE = {
  HAS: 'has',
  NSIP: 'nsip',
} as const;

export const NSIP_DCO_STATUS = {
  APPROVED: 'approved',
  GRANTED: 'granted',
  PARTIALLY_CONSENTED: 'partially_consented',
  QUASHED: 'quashed',
  REDETERMINATION: 'redetermination',
  REFUSED: 'refused',
  REVOKED: 'revoked',
  SPLIT_DECISION: 'split-decision',
  WITHDRAWN: 'withdrawn',
} as const;

export const NSIP_DECISION = {
  APPROVED: 'approved',
  GRANTED: 'granted',
  PARTIALLY_CONSENTED: 'partially_consented',
  QUASHED: 'quashed',
  REDETERMINATION: 'redetermination',
  REFUSED: 'refused',
  SPLIT_DECISION: 'split-decision',
  WITHDRAWN: 'withdrawn',
} as const;

export const NSIP_DESIGN_APPROACH_DOCUMENT = {
  AWAITING_SUBMISSION: 'awaiting_submission',
  NOT_APPLICABLE: 'not_applicable',
  SUBMITTED_BY_APPLICANT: 'submitted_by_applicant',
} as const;

export const NSIP_DOCUMENT_CASE_STAGE = {
  0: '0',
  ACCEPTANCE: 'acceptance',
  CORRESPONDENCE: 'correspondence',
  DECISION: 'decision',
  DEVELOPERS_APPLICATION: 'developers_application',
  DRAFT: 'draft',
  EXAMINATION: 'examination',
  POST_DECISION: 'post_decision',
  PRE_APPLICATION: 'pre-application',
  PRE_EXAMINATION: 'pre-examination',
  RECOMMENDATION: 'recommendation',
  WITHDRAWN: 'withdrawn',
} as const;

export const NSIP_FAST_TRACK_ADMISSION_DOCUMENT = {
  AWAITING_SUBMISSION: 'awaiting_submission',
  NOT_APPLICABLE: 'not_applicable',
  SUBMITTED_BY_APPLICANT: 'submitted_by_applicant',
} as const;

export const NSIP_INVOICE_STAGE = {
  ACCEPTANCE: 'acceptance',
  FINAL_EXAMINATION: 'final_examination',
  INITIAL_EXAMINATION: 'initial_examination',
  PRE_ACCEPTANCE: 'pre_acceptance',
  PRE_EXAMINATION: 'pre_examination',
} as const;

export const NSIP_LANGUAGE = {
  ENGLISH: 'English',
  WELSH: 'Welsh',
} as const;

export const NSIP_MAP_ZOOM_LEVEL = {
  BOROUGH: 'borough',
  CITY: 'city',
  COUNTRY: 'country',
  COUNTY: 'county',
  DISTRICT: 'district',
  JUNCTION: 'junction',
  NONE: 'none',
  REGION: 'region',
  TOWN: 'town',
} as const;

export const NSIP_MATURE_OUTLINE_CONTROL_DOCUMENT = {
  AWAITING_SUBMISSION: 'awaiting_submission',
  NOT_APPLICABLE: 'not_applicable',
  SUBMITTED_BY_APPLICANT: 'submitted_by_applicant',
} as const;

export const NSIP_MEETING_TYPE = {
  EVIDENCE_PLAN: 'evidence_plan',
  PROJECT: 'project',
} as const;

export const NSIP_MULTIPARTY_APPLICATION_CHECK_DOCUMENT = {
  AWAITING_SUBMISSION: 'awaiting_submission',
  NOT_APPLICABLE: 'not_applicable',
  SUBMITTED_BY_APPLICANT: 'submitted_by_applicant',
} as const;

export const NSIP_NEW_MATURITY = {
  A: 'a',
  B: 'b',
  C: 'c',
  D: 'd',
  E: 'e',
  F: 'f',
  G: 'g',
} as const;

export const NSIP_ORIGIN = {
  CITIZEN: 'citizen',
  LPA: 'lpa',
  OGD: 'ogd',
  PINS: 'pins',
} as const;

export const NSIP_PLANNING_INSPECTORATE_ROLE = {
  ADVISOR: 'advisor',
  FACILITATOR: 'facilitator',
  OBSERVER: 'observer',
} as const;

export const NSIP_POLICY_COMPLIANCE_DOCUMENT = {
  AWAITING_SUBMISSION: 'awaiting_submission',
  NOT_APPLICABLE: 'not_applicable',
  SUBMITTED_BY_APPLICANT: 'submitted_by_applicant',
} as const;

export const NSIP_PRINCIPAL_AREA_DISAGREEMENT_SUMMARY_STMT = {
  AWAITING_SUBMISSION: 'awaiting_submission',
  NOT_APPLICABLE: 'not_applicable',
  SUBMITTED_BY_APPLICANT: 'submitted_by_applicant',
} as const;

export const NSIP_PROJECT_TYPE = {
  BC_01_OFFICE_USE: 'BC01 - Office Use',
  BC_02_RESEARCH_AND_DEVELOPMENT_OF_PRODUCTS_OR_PROCESSES: 'BC02 - Research and Development of Products or Processes',
  BC_03_AN_INDUSTRIAL_PROCESS_OR_PROCESSES: 'BC03 - An Industrial Process or Processes',
  BC_04_STORAGE_OR_DISTRIBUTION_OF_GOODS: 'BC04 - Storage or Distribution of Goods',
  BC_05_CONFERENCES: 'BC05 - Conferences',
  BC_06_EXHIBITIONS: 'BC06 - Exhibitions',
  BC_07_SPORT: 'BC07 - Sport',
  BC_08_LEISURE: 'BC08 - Leisure',
  BC_09_TOURISM: 'BC09 - Tourism',
  BC_10_DATA_CENTRES: 'BC10 - Data Centres',
  EN_01_GENERATING_STATIONS: 'EN01 - Generating Stations',
  EN_02_ELECTRIC_LINES: 'EN02 - Electric Lines',
  EN_03_UNDERGROUND_GAS_STORAGE_FACILITIES: 'EN03 - Underground Gas Storage Facilities',
  EN_04_LNG_FACILITIES: 'EN04 - LNG Facilities',
  EN_05_GAS_RECEPTION_FACILITIES: 'EN05 - Gas Reception Facilities',
  EN_06_GAS_TRANSPORTER_PIPE_LINES: 'EN06 - Gas Transporter Pipe-lines',
  EN_07_OTHER_PIPE_LINES: 'EN07 - Other Pipe-lines',
  TR_01_HIGHWAYS: 'TR01 - Highways',
  TR_02_AIRPORTS: 'TR02 - Airports',
  TR_03_HARBOUR_FACILITIES: 'TR03 - Harbour Facilities',
  TR_04_RAILWAYS: 'TR04 - Railways',
  TR_05_RAIL_FREIGHT_INTERCHANGES: 'TR05 - Rail Freight Interchanges',
  WA_01_DAMS_AND_RESERVOIRS: 'WA01 - Dams and Reservoirs',
  WA_02_TRANSFER_OF_WATER_RESOURCES: 'WA02 - Transfer of Water Resources',
  WS_01_HAZARDOUS_WASTE_FACILITIES: 'WS01 - Hazardous Waste Facilities',
  WW_01_WASTE_WATER_TREATMENT_PLANTS: 'WW01 - Waste Water Treatment Plants',
} as const;

export const NSIP_PUBLIC_SECTOR_EQUALITY_DUTY = {
  AWAITING_SUBMISSION: 'awaiting_submission',
  NOT_APPLICABLE: 'not_applicable',
  SUBMITTED_BY_APPLICANT: 'submitted_by_applicant',
} as const;

export const NSIP_PUBLISH_STATUS = {
  PUBLISHED: 'published',
  UNPUBLISHED: 'unpublished',
} as const;

export const NSIP_PUBLISHED_STATUS = {
  ARCHIVED: 'archived',
  AWAITING_UPLOAD: 'awaiting_upload',
  CHECKED: 'checked',
  DO_NOT_PUBLISH: 'do_not_publish',
  INVALID: 'invalid',
  NOT_CHECKED: 'not_checked',
  PUBLISHED: 'published',
  PUBLISHING: 'publishing',
  READY_TO_PUBLISH: 'ready_to_publish',
  UNPUBLISHED: 'unpublished',
  UNPUBLISHING: 'unpublishing',
} as const;

export const NSIP_RECOMMENDATION = {
  RECOMMEND_CONSENT: 'recommend_consent',
  RECOMMEND_PARTIAL_CONSENT: 'recommend_partial_consent',
  RECOMMEND_REFUSAL: 'recommend_refusal',
} as const;

export const NSIP_REDACTED_STATUS = {
  AI_REDACTION_FAILED: 'ai_redaction_failed',
  AI_SUGGESTIONS_REVIEW_REQUIRED: 'ai_suggestions_review_required',
  AI_SUGGESTIONS_REVIEWED: 'ai_suggestions_reviewed',
  AWAITING_AI_REDACTION: 'awaiting_ai_redaction',
  AWAITING_AI_SUGGESTIONS: 'awaiting_ai_suggestions',
  NO_REDACTION_REQUIRED: 'no_redaction_required',
  NOT_REDACTED: 'not_redacted',
  REDACTED: 'redacted',
} as const;

export const NSIP_REGIONS = {
  EAST_MIDLANDS: 'east_midlands',
  EASTERN: 'eastern',
  LONDON: 'london',
  NORTH_EAST: 'north_east',
  NORTH_WEST: 'north_west',
  SOUTH_EAST: 'south_east',
  SOUTH_WEST: 'south_west',
  WALES: 'wales',
  WEST_MIDLANDS: 'west_midlands',
  YORKSHIRE_AND_THE_HUMBER: 'yorkshire_and_the_humber',
} as const;

export const NSIP_REGISTER_FOR = {
  FAMILY_GROUP: 'FAMILY_GROUP',
  ORGANISATION: 'ORGANISATION',
  PERSON: 'PERSON',
} as const;

export const NSIP_REPRESENTATION_FROM = {
  AGENT: 'AGENT',
  ORGANISATION: 'ORGANISATION',
  PERSON: 'PERSON',
} as const;

export const NSIP_REPRESENTATION_TYPE = {
  ANOTHER_INDIVIDUAL: 'Another Individual',
  LOCAL_AUTHORITIES: 'Local Authorities',
  MEMBERS_OF_THE_PUBLIC_BUSINESSES: 'Members of the Public/Businesses',
  NON_STATUTORY_ORGANISATIONS: 'Non-Statutory Organisations',
  PARISH_COUNCILS: 'Parish Councils',
  PUBLIC_BUSINESSES: 'Public & Businesses',
  STATUTORY_CONSULTEES: 'Statutory Consultees',
} as const;

export const NSIP_SECTOR = {
  BC_BUSINESS_AND_COMMERCIAL: 'BC - Business and Commercial',
  EN_ENERGY: 'EN - Energy',
  TR_TRANSPORT: 'TR - Transport',
  WA_WATER: 'WA - Water',
  WS_WASTE: 'WS - Waste',
  WW_WASTE_WATER: 'WW - Waste Water',
} as const;

export const NSIP_SECURITY_CLASSIFICATION = {
  OFFICIAL: 'official',
  PUBLIC: 'public',
  SECRET: 'secret',
  TOP_SECRET: 'top-secret',
} as const;

export const NSIP_SOURCE_SYSTEM = {
  BACK_OFFICE_APPEALS: 'back-office-appeals',
  BACK_OFFICE_APPLICATIONS: 'back-office-applications',
  DCO_PORTAL: 'dco-portal',
  HORIZON: 'horizon',
  NI_FILE: 'ni_file',
  SHAREPOINT: 'sharepoint',
} as const;

export const NSIP_STAGE = {
  ACCEPTANCE: 'acceptance',
  DECISION: 'decision',
  DRAFT: 'draft',
  EXAMINATION: 'examination',
  POST_DECISION: 'post_decision',
  PRE_APPLICATION: 'pre_application',
  PRE_EXAMINATION: 'pre_examination',
  RECOMMENDATION: 'recommendation',
  WITHDRAWN: 'withdrawn',
} as const;

export const NSIP_STATUS = {
  ARCHIVED: 'archived',
  AWAITING_REVIEW: 'awaiting_review',
  DRAFT: 'draft',
  INVALID: 'invalid',
  PUBLISHED: 'published',
  REFERRED: 'referred',
  UNPUBLISHED: 'unpublished',
  VALID: 'valid',
  WITHDRAWN: 'withdrawn',
} as const;

export const NSIP_SUB_PROJECT_TYPE = {
  BIOMASS: 'biomass',
  COAL_POWER_STATION: 'coal_power_station',
  ENERGY_FROM_WASTE: 'energy_from_waste',
  GAS_POWER_STATION: 'gas_power_station',
  HYDRO_ELECTRIC: 'hydro_electric',
  HYDROGEN_POWER_STATION: 'hydrogen_power_station',
  NUCLEAR: 'nuclear',
  OFFSHORE_WIND: 'offshore_wind',
  ONSHORE_WIND: 'onshore_wind',
  SOLAR: 'solar',
  TIDAL_BARRAGE: 'tidal_barrage',
} as const;

export const NSIP_SUBSCRIPTION_TYPE = {
  ALL_UPDATES: 'allUpdates',
  APPLICATION_DECIDED: 'applicationDecided',
  APPLICATION_SUBMITTED: 'applicationSubmitted',
  REGISTRATION_OPEN: 'registrationOpen',
} as const;

export const NSIP_TIER = {
  BASIC: 'basic',
  ENHANCED: 'enhanced',
  STANDARD: 'standard',
} as const;

export const NSIP_UPDATE_STATUS = {
  ARCHIVED: 'archived',
  DRAFT: 'draft',
  PUBLISHED: 'published',
  READY_TO_PUBLISH: 'ready-to-publish',
  READY_TO_UNPUBLISH: 'ready-to-unpublish',
  UNPUBLISHED: 'unpublished',
} as const;

export const NSIP_VIRUS_CHECK_STATUS = {
  AFFECTED: 'affected',
  NOT_SCANNED: 'not_scanned',
  SCANNED: 'scanned',
} as const;

export const PLAN_TYPE = {
  LOCAL_PLANS: 'local_plans',
  OTHER: 'other',
} as const;

export const REDACTION_STATUS = {
  REDACTED: 'redacted',
  UNREDACTED: 'unredacted',
} as const;

export const SERVICE_USER_TYPE = {
  AGENT: 'Agent',
  APPELLANT: 'Appellant',
  APPLICANT: 'Applicant',
  INTERESTED_PARTY: 'InterestedParty',
  REPRESENTATION_CONTACT: 'RepresentationContact',
  RULE_6_PARTY: 'Rule6Party',
  SUBSCRIBER: 'Subscriber',
} as const;

export const STATUS = {
  CHECKED: 'checked',
  DONOTPUBLISH: 'donotpublish',
  PUBLISHED: 'published',
  READYTOPUBLISH: 'readytopublish',
  UNCHECKED: 'unchecked',
} as const;

/** @deprecated use APPEAL_UNDER_ACT_SECTION **/
export const APPEAL_APPEAL_UNDER_ACT_SECTION = APPEAL_UNDER_ACT_SECTION;