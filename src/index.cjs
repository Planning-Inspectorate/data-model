'use strict';

var path = require('path');
var url = require('url');
var fs = require('fs');
var promises = require('fs/promises');
var jsoncParser = require('jsonc-parser');

var _documentCurrentScript = typeof document !== 'undefined' ? document.currentScript : null;
/**
 * Load all schemas from a directory and return a map of schema name to parsed schema object.
 *
 * @param {string} dirPath
 * @returns {Promise<Object<string,any>>}
 */
async function loadSchemas(dirPath) {
	const entries = await promises.readdir(dirPath);
	const schemaFiles = entries.filter(isSchemaFile);

	/** @type {Object<string,any>} */
	const schemaMap = {};
	await Promise.all(
		schemaFiles.map(async (filePath) => {
			schemaMap[path.basename(filePath)] = await loadSchema(path.join(dirPath, filePath));
		})
	);
	return schemaMap;
}

/**
 * Load the schema file and parse it.
 *
 * @param {string} filePath
 * @returns {Promise<any>}
 */
async function loadSchema(filePath) {
	const content = await promises.readFile(filePath);
	return jsoncParser.parse(content.toString());
}

/**
 * Does this file path have a schema extension?
 *
 * @param {string} filePath
 * @returns {boolean}
 */
function isSchemaFile(filePath) {
	const fileName = path.basename(filePath);
	return fileName.endsWith('schema.jsonc') || fileName.endsWith('schema.json');
}

/**
 * Load all schemas from a directory and return a map of schema name to parsed schema object.
 *
 * @param {string} dirPath
 * @returns {Object<string,any>}
 */
function loadSchemasSync(dirPath) {
	const entries = fs.readdirSync(dirPath);
	const schemaFiles = entries.filter(isSchemaFile);

	/** @type {Object<string,any>} */
	const initialSchemaMap = {};

	return schemaFiles.reduce((acc, filePath) => {
		return {
			...acc,
			[path.basename(filePath)]: loadSchemaSync(path.join(dirPath, filePath))
		};
	}, initialSchemaMap);
}

/**
 * Load the schema file and parse it.
 *
 * @param {string} filePath
 * @returns {any}
 */
function loadSchemaSync(filePath) {
	const content = fs.readFileSync(filePath);
	return jsoncParser.parse(content.toString());
}

const ADDRESS_TYPE = Object.freeze({
  CONTACT: 'contact',
  NEIGHBOURING: 'neighbouring',
  ORGANISATION: 'organisation',
  SITE: 'site',
});

const APPEAL_GROUP_C_CASE_TYPE = Object.freeze({
  ENV: 'ENV',
  G: 'G',
  HH: 'HH',
  HR: 'HR',
  L: 'L',
  Q: 'Q',
  TPO: 'TPO',
  TRN: 'TRN',
});

const APPEAL_HAS_CASE_DECISION_OUTCOME = Object.freeze({
  ALLOWED: 'allowed',
  DISMISSED: 'dismissed',
  INVALID: 'invalid',
  SPLIT_DECISION: 'split_decision',
});

const APPEAL_HAS_CASE_STATUS = Object.freeze({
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
});

const APPEAL_HAS_CASE_TYPE = Object.freeze({
  D: 'D',
  Z: 'Z',
  ZA: 'ZA',
  ZP: 'ZP',
});

const APPEAL_HAS_TYPE_OF_PLANNING_APPLICATION = Object.freeze({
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
});

const APPEAL_S_78_CASE_TYPE = Object.freeze({
  C: 'C',
  F: 'F',
  G: 'G',
  H: 'H',
  W: 'W',
  X: 'X',
  Y: 'Y',
});

const APPEAL_UNDER_ACT_SECTION = Object.freeze({
  EXISTING_DEVELOPMENT: 'existing-development',
  PROPOSED_CHANGES_TO_A_LISTED_BUILDING: 'proposed-changes-to-a-listed-building',
  PROPOSED_USE_OF_A_DEVELOPMENT: 'proposed-use-of-a-development',
});

const APPEAL_ALLOCATION_LEVEL = Object.freeze({
  A: 'A',
  B: 'B',
  C: 'C',
  D: 'D',
  E: 'E',
  F: 'F',
  G: 'G',
  H: 'H',
});

const APPEAL_APPELLANT_PROCEDURE_PREFERENCE = Object.freeze({
  HEARING: 'hearing',
  INQUIRY: 'inquiry',
  WRITTEN: 'written',
});

const APPEAL_APPLICATION_DECISION = Object.freeze({
  GRANTED: 'granted',
  NOT_RECEIVED: 'not_received',
  REFUSED: 'refused',
});

const APPEAL_APPLICATION_MADE_UNDER_ACT_SECTION = Object.freeze({
  EXISTING_DEVELOPMENT: 'existing-development',
  PROPOSED_CHANGES_TO_A_LISTED_BUILDING: 'proposed-changes-to-a-listed-building',
  PROPOSED_USE_OF_A_DEVELOPMENT: 'proposed-use-of-a-development',
});

const APPEAL_APPLICATION_PART_OR_WHOLE_DEVELOPMENT = Object.freeze({
  ALL_OF_THE_DEVELOPMENT: 'all-of-the-development',
  PART_OF_THE_DEVELOPMENT: 'part-of-the-development',
});

const APPEAL_CASE_DECISION_OUTCOME = Object.freeze({
  ALLOWED: 'allowed',
  DISMISSED: 'dismissed',
  INVALID: 'invalid',
  NOTICE_QUASHED: 'notice_quashed',
  NOTICE_UPHELD: 'notice_upheld',
  NOTICE_VARIED_AND_UPHELD: 'notice_varied_and_upheld',
  PLANNING_PERMISSION_GRANTED: 'planning_permission_granted',
  QUASHED_ON_LEGAL_GROUNDS: 'quashed_on_legal_grounds',
  SPLIT_DECISION: 'split_decision',
});

const APPEAL_CASE_PROCEDURE = Object.freeze({
  HEARING: 'hearing',
  INQUIRY: 'inquiry',
  WRITTEN: 'written',
  WRITTEN_PART_1: 'writtenPart1',
  WRITTEN_PART_2: 'writtenPart2',
});

const APPEAL_CASE_STAGE = Object.freeze({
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
});

const APPEAL_CASE_STATUS = Object.freeze({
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
});

const APPEAL_CASE_SUB_TYPE = Object.freeze({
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
});

const APPEAL_CASE_TYPE = Object.freeze({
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
});

const APPEAL_CASE_VALIDATION_OUTCOME = Object.freeze({
  INCOMPLETE: 'incomplete',
  INVALID: 'invalid',
  VALID: 'valid',
});

const APPEAL_DEVELOPMENT_TYPE = Object.freeze({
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
});

const APPEAL_DISCONTINUANCE_NOTICE_SERVED_REASON = Object.freeze({
  DANGER_TO_MEMBERS_OF_THE_PUBLIC: 'danger-to-members-of-the-public',
  OTHER: 'other',
  RISK_OF_INJURY_TO_THE_AMENITY_OF_LOCALITY: 'risk-of-injury-to-the-amenity-of-locality',
});

const APPEAL_DOCUMENT_TYPE = Object.freeze({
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
});

const APPEAL_EIA_DEVELOPMENT_DESCRIPTION = Object.freeze({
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
});

const APPEAL_EIA_ENVIRONMENTAL_IMPACT_SCHEDULE = Object.freeze({
  SCHEDULE_1: 'schedule-1',
  SCHEDULE_2: 'schedule-2',
});

const APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES = Object.freeze({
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
});

const APPEAL_EVENT_STATUS = Object.freeze({
  CHANGE_OF_PROCEDURE: 'change_of_procedure',
  CONFIRMED: 'confirmed',
  IN_ABEYANCE: 'in_abeyance',
  LINK_TO_ENFORCEMENT: 'link_to_enforcement',
  NEW_RESCHEDULED: 'new_rescheduled',
  OFFERED: 'offered',
  PENDING: 'pending',
  POSTPONED: 'postponed',
  WITHDRAWN: 'withdrawn',
});

const APPEAL_EVENT_TYPE = Object.freeze({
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
});

const APPEAL_INVALID_OR_INCOMPLETE_DETAILS = Object.freeze({
  CONTAINS_LINKS_TO_WEB_PAGES: 'Contains links to web pages',
  DUPLICATED_OR_REPEATED_COMMENT: 'Duplicated or repeated comment',
  INCLUDES_INFLAMMATORY_CONTENT: 'Includes inflammatory content',
  INCLUDES_PERSONAL_OR_MEDICAL_INFORMATION: 'Includes personal or medical information',
  NO_LIST_OF_SUGGESTED_CONDITIONS: 'No list of suggested conditions',
  NOT_RELEVANT_TO_THIS_APPEAL: 'Not relevant to this appeal',
  RECEIVED_AFTER_DEADLINE: 'Received after deadline',
  OTHER_REASON: 'other_reason',
});

const APPEAL_KNOWS_ALL_OWNERS = Object.freeze({
  NO: 'No',
  SOME: 'Some',
  YES: 'Yes',
});

const APPEAL_KNOWS_OTHER_OWNERS = Object.freeze({
  NO: 'No',
  SOME: 'Some',
  YES: 'Yes',
});

const APPEAL_LINKED_CASE_STATUS = Object.freeze({
  CHILD: 'child',
  LEAD: 'lead',
});

const APPEAL_LPA_PROCEDURE_PREFERENCE = Object.freeze({
  HEARING: 'hearing',
  INQUIRY: 'inquiry',
  WRITTEN: 'written',
});

const APPEAL_LPA_QUESTIONNAIRE_VALIDATION_OUTCOME = Object.freeze({
  COMPLETE: 'complete',
  INCOMPLETE: 'incomplete',
});

const APPEAL_NOTIFICATION_METHOD = Object.freeze({
  ADVERT: 'advert',
  LETTER: 'letter',
  NOT_NOTIFIED: 'not_notified',
  NOTICE: 'notice',
});

const APPEAL_ORIGIN = Object.freeze({
  CITIZEN: 'citizen',
  LPA: 'lpa',
  OGD: 'ogd',
  PINS: 'pins',
});

const APPEAL_REDACTED_STATUS = Object.freeze({
  NO_REDACTION_REQUIRED: 'no_redaction_required',
  NOT_REDACTED: 'not_redacted',
  REDACTED: 'redacted',
});

const APPEAL_REPRESENTATION_STATUS = Object.freeze({
  ARCHIVED: 'archived',
  AWAITING_REVIEW: 'awaiting_review',
  DRAFT: 'draft',
  INVALID: 'invalid',
  INVALID_INCOMPLETE: 'invalid_incomplete',
  PUBLISHED: 'published',
  REFERRED: 'referred',
  VALID: 'valid',
  WITHDRAWN: 'withdrawn',
});

const APPEAL_REPRESENTATION_TYPE = Object.freeze({
  COMMENT: 'comment',
  FINAL_COMMENT: 'final_comment',
  PROOFS_EVIDENCE: 'proofs_evidence',
  STATEMENT: 'statement',
});

const APPEAL_SOURCE = Object.freeze({
  CITIZEN: 'citizen',
  LPA: 'lpa',
});

const APPEAL_SOURCE_SYSTEM = Object.freeze({
  ACP: 'acp',
  BACK_OFFICE_APPEALS: 'back-office-appeals',
  HORIZON: 'horizon',
  SHAREPOINT: 'sharepoint',
});

const APPEAL_TYPE_OF_PLANNING_APPLICATION = Object.freeze({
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
});

const APPEAL_VIRUS_CHECK_STATUS = Object.freeze({
  AFFECTED: 'affected',
  NOT_SCANNED: 'not_scanned',
  SCANNED: 'scanned',
});

const APPLICATION_PHASE = Object.freeze({
  APPLICATION: 'Application',
  PRE_APPLICATION: 'Pre-application',
});

const APPLICATION_PHASE_ID = Object.freeze({
  APPLICATION: 'application',
  PRE_APPLICATION: 'pre-application',
});

const APPLICATION_STAGE = Object.freeze({
  ACCEPTED: 'Accepted',
  CONSULTATION: 'Consultation',
  FINAL_DECISION: 'Final decision',
  HEARING: 'Hearing',
  INQUIRY: 'Inquiry',
  PROCEDURE_CHOICE: 'Procedure choice',
  WRITTEN_REPRESENTATIONS: 'Written representations',
});

const APPLICATION_STATUS = Object.freeze({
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
});

const APPLICATION_UPDATE_STATUS = Object.freeze({
  DRAFT: 'Draft',
  PUBLISHED: 'Published',
  UNPUBLISHED: 'Unpublished',
});

const APPLICATION_CATEGORY = Object.freeze({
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
});

const APPLICATION_DECISION_OUTCOME = Object.freeze({
  APPROVED: 'Approved',
  APPROVED_WITH_CONDITIONS: 'Approved with conditions',
  REFUSED: 'Refused',
  WITHDRAWN: 'Withdrawn',
});

const APPLICATION_EIA_SCREENING_OUTCOME = Object.freeze({
  NOT_REQUIRED: 'not required',
  REQUIRED: 'required',
});

const APPLICATION_EMAIL_STATUS = Object.freeze({
  DELIVERED: 'Delivered',
  PERMANENT_FAILURE: 'Permanent failure',
  SENDING: 'Sending',
  TECHNICAL_FAILURE: 'Technical failure',
  TEMPORARY_FAILURE: 'Temporary failure',
});

const APPLICATION_PRE_APPLICATION_ADVICE_ID = Object.freeze({
  COUNCIL: 'council',
  NO: 'no',
  PINS: 'pins',
});

const APPLICATION_PROCEDURE = Object.freeze({
  HEARING: 'Hearing',
  INQUIRY: 'Inquiry',
  WRITTEN_REPRESENTATIONS: 'Written representations',
});

const APPLICATION_REPRESENTATION_STATUS = Object.freeze({
  ACCEPTED: 'Accepted',
  AWAITING_REVIEW: 'Awaiting review',
  REJECTED: 'Rejected',
  WITHDRAWN: 'Withdrawn',
});

const APPLICATION_REPRESENTED_CATEGORY = Object.freeze({
  CONSULTEES: 'Consultees',
  INTERESTED_PARTY: 'Interested party',
});

const APPLICATION_REPRESENTED_TYPE = Object.freeze({
  A_PERSON: 'A person',
  AN_ORGANISATION_OR_CHARITY_I_DO_NOT_WORK_OR_VOLUNTEER_FOR: 'An organisation or charity I do not work or volunteer for',
  AN_ORGANISATION_OR_CHARITY_I_WORK_OR_VOLUNTEER_FOR: 'An organisation or charity I work or volunteer for',
});

const APPLICATION_S_62_A_APPLICANT_TYPE_ID = Object.freeze({
  INDIVIDUAL: 'individual',
  ORGANISATION: 'organisation',
});

const APPLICATION_S_62_A_APPLICATION_CATEGORY = Object.freeze({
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
});

const APPLICATION_S_62_A_APPLICATION_CATEGORY_ID = Object.freeze({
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
});

const APPLICATION_S_62_A_APPLICATION_CLASSIFICATION = Object.freeze({
  MAJOR: 'Major',
  NON_MAJOR: 'Non-major',
});

const APPLICATION_S_62_A_APPLICATION_CLASSIFICATION_ID = Object.freeze({
  MAJOR: 'major',
  NON_MAJOR: 'non-major',
});

const APPLICATION_S_62_A_APPLICATION_DECISION_OUTCOME = Object.freeze({
  GRANTED_WITH_CONDITIONS: 'Granted with conditions',
  REFUSED: 'Refused',
});

const APPLICATION_S_62_A_APPLICATION_DECISION_OUTCOME_ID = Object.freeze({
  GRANTED_WITH_CONDITIONS: 'granted-with-conditions',
  REFUSED: 'refused',
});

const APPLICATION_S_62_A_APPLICATION_OUTCOME_TYPE = Object.freeze({
  DECISION: 'Decision',
  RECOMMENDATION: 'Recommendation',
});

const APPLICATION_S_62_A_APPLICATION_OUTCOME_TYPE_ID = Object.freeze({
  DECISION: 'decision',
  RECOMMENDATION: 'recommendation',
});

const APPLICATION_S_62_A_APPLICATION_PROCEDURE = Object.freeze({
  HEARING: 'Hearing',
  INQUIRY: 'Inquiry',
  WRITTEN_REPRESENTATIONS: 'Written representations',
});

const APPLICATION_S_62_A_APPLICATION_PROCEDURE_ID = Object.freeze({
  HEARING: 'hearing',
  WRITTEN_REPS: 'written-reps',
});

const APPLICATION_S_62_A_APPLICATION_SPECIALISM = Object.freeze({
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
});

const APPLICATION_S_62_A_APPLICATION_SPECIALISM_ID = Object.freeze({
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
});

const APPLICATION_S_62_A_APPLICATION_STAGE = Object.freeze({
  CONSULTATION: 'Consultation',
  DECISION: 'Decision',
  HEARING: 'Hearing',
  PROCEDURE_DECISION: 'Procedure decision',
  VALIDATION: 'Validation',
  WRITTEN_REPRESENTATIONS: 'Written representations',
});

const APPLICATION_S_62_A_APPLICATION_STAGE_ID = Object.freeze({
  CONSULTATION: 'consultation',
  DECISION: 'decision',
  HEARING: 'hearing',
  PROCEDURE_DECISION: 'procedure-decision',
  VALIDATION: 'validation',
  WRITTEN_REPRESENTATIONS: 'written-representations',
});

const APPLICATION_S_62_A_APPLICATION_STATUS = Object.freeze({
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
});

const APPLICATION_S_62_A_APPLICATION_STATUS_ID = Object.freeze({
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
});

const APPLICATION_S_62_A_APPLICATION_SUB_TYPE = Object.freeze({
  LISTED_BUILDING_CONSENT_LBC: 'Listed building consent (LBC)',
  PLANNING_PERMISSION: 'Planning permission',
});

const APPLICATION_S_62_A_APPLICATION_SUB_TYPE_ID = Object.freeze({
  LISTED_BUILDING_CONSENT: 'listed-building-consent',
  PLANNING_PERMISSION: 'planning-permission',
});

const APPLICATION_S_62_A_APPLICATION_TYPE = Object.freeze({
  APPROVAL_OF_RESERVED_MATTERS_FOLLOWING_OUTLINE_APPROVAL: 'Approval of reserved matters following outline approval',
  OUTLINE_PLANNING_PERMISSION_WITH_ALL_MATTERS_RESERVED: 'Outline planning permission with all matters reserved',
  OUTLINE_PLANNING_PERMISSION_WITH_SOME_MATTERS_RESERVED: 'Outline planning permission with some matters reserved',
  PLANNING_PERMISSION: 'Planning permission',
  PLANNING_PERMISSION_AND_LISTED_BUILDING_CONSENT_LBC_FOR_ALTERATIONS_EXTENSION_OR_DEMOLITION_OF_A_LISTED_BUILDING: 'Planning permission and listed building consent (LBC) for alterations, extension or demolition of a listed building',
});

const APPLICATION_S_62_A_APPLICATION_TYPE_ID = Object.freeze({
  APPROVAL_OF_RESERVED_MATTERS: 'approval-of-reserved-matters',
  OUTLINE_PLANNING_PERMISSION_ALL_RESERVED: 'outline-planning-permission-all-reserved',
  OUTLINE_PLANNING_PERMISSION_SOME_RESERVED: 'outline-planning-permission-some-reserved',
  PLANNING_PERMISSION: 'planning-permission',
  PLANNING_PERMISSION_AND_LISTED_BUILDING_CONSENT: 'planning-permission-and-listed-building-consent',
});

const APPLICATION_S_62_A_INSPECTOR_BAND = Object.freeze({
  1: '1',
  2: '2',
  3: '3',
});

const APPLICATION_S_62_A_INSPECTOR_BAND_ID = Object.freeze({
  BAND_1: 'band-1',
  BAND_2: 'band-2',
  BAND_3: 'band-3',
});

const APPLICATION_S_62_A_SITE_AREA_ORIGINAL_UNIT_ID = Object.freeze({
  HECTARES: 'hectares',
  METRES_SQUARED: 'metres-squared',
});

const APPLICATION_S_62_A_SITE_VISIT_TYPE = Object.freeze({
  ACCESS_REQUIRED_SITE_VISIT_ARSV: 'Access required site visit (ARSV)',
  UNACCOMPANIED_SITE_VISIT_USV: 'Unaccompanied site visit (USV)',
});

const APPLICATION_S_62_A_SITE_VISIT_TYPE_ID = Object.freeze({
  ACCESS_REQUIRED: 'access-required',
  UNACCOMPANIED: 'unaccompanied',
});

const APPLICATION_SUB_TYPE = Object.freeze({
  LISTED_BUILDING_CONSENT_LBC: 'Listed building consent (LBC)',
  PLANNING_PERMISSION: 'Planning permission',
});

const APPLICATION_SUBMITTED_FOR = Object.freeze({
  MYSELF: 'Myself',
  ON_BEHALF_OF_ANOTHER_PERSON_OR_AN_ORGANISATION: 'On behalf of another person or an organisation',
});

const APPLICATION_SUBMITTED_RECEIVED_METHOD = Object.freeze({
  EMAIL: 'Email',
  IN_PERSON: 'In person',
  ONLINE: 'Online',
  PHONE: 'Phone',
  POST: 'Post',
});

const APPLICATION_TYPE = Object.freeze({
  APPROVAL_OF_RESERVED_MATTERS_FOLLOWING_OUTLINE_APPROVAL: 'Approval of reserved matters following outline approval',
  OUTLINE_PLANNING_PERMISSION_WITH_ALL_MATTERS_RESERVED: 'Outline planning permission with all matters reserved',
  OUTLINE_PLANNING_PERMISSION_WITH_SOME_MATTERS_RESERVED: 'Outline planning permission with some matters reserved',
  PLANNING_PERMISSION: 'Planning permission',
  PLANNING_PERMISSION_AND_LISTED_BUILDING_CONSENT_LBC_FOR_ALTERATIONS_EXTENSION_OR_DEMOLITION_OF_A_LISTED_BUILDING: 'Planning permission and listed building consent (LBC) for alterations, extension or demolition of a listed building',
});

const APPLICATION_WITHDRAWAL_REASON = Object.freeze({
  CHANGE_OF_OPINION: 'Change of opinion',
  MISTAKEN_SUBMISSION: 'Mistaken submission',
  MISUNDERSTANDING: 'Misunderstanding',
  PERSONAL_REASONS: 'Personal reasons',
});

const CASE_STAGE = Object.freeze({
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
});

const EVENT_LOCATION_TYPE = Object.freeze({
  HYBRID: 'hybrid',
  IN_PERSON: 'in_person',
  VIRTUAL: 'virtual',
});

const EVENT_TYPE = Object.freeze({
  EXAMINATION_HEARING: 'examination_hearing',
  GATEWAY_2_WORKSHOP: 'gateway_2_workshop',
  OTHER: 'other',
});

const EXAMINATION_OUTCOME = Object.freeze({
  SOUND: 'Sound',
  UNSOUND: 'Unsound',
});

const MESSAGE_EVENT_TYPE = Object.freeze({
  CREATE: 'Create',
  DELETE: 'Delete',
  PUBLISH: 'Publish',
  UNPUBLISH: 'Unpublish',
  UPDATE: 'Update',
});

const METHOD = Object.freeze({
  EMAIL: 'email',
  FAX: 'fax',
  MEETING: 'meeting',
  PHONE: 'phone',
  POST: 'post',
});

const NSIP_PROJECT_SOURCE_SYSTEM = Object.freeze({
  BACK_OFFICE_APPLICATIONS: 'back-office-applications',
  HORIZON: 'horizon',
});

const NSIP_CA_AND_TP_EVIDENCE = Object.freeze({
  AWAITING_SUBMISSION: 'awaiting_submission',
  NOT_APPLICABLE: 'not_applicable',
  SUBMITTED_BY_APPLICANT: 'submitted_by_applicant',
});

const NSIP_CASE_TYPE = Object.freeze({
  HAS: 'has',
  NSIP: 'nsip',
});

const NSIP_DCO_STATUS = Object.freeze({
  APPROVED: 'approved',
  GRANTED: 'granted',
  PARTIALLY_CONSENTED: 'partially_consented',
  QUASHED: 'quashed',
  REDETERMINATION: 'redetermination',
  REFUSED: 'refused',
  REVOKED: 'revoked',
  SPLIT_DECISION: 'split-decision',
  WITHDRAWN: 'withdrawn',
});

const NSIP_DECISION = Object.freeze({
  APPROVED: 'approved',
  GRANTED: 'granted',
  PARTIALLY_CONSENTED: 'partially_consented',
  QUASHED: 'quashed',
  REDETERMINATION: 'redetermination',
  REFUSED: 'refused',
  SPLIT_DECISION: 'split-decision',
  WITHDRAWN: 'withdrawn',
});

const NSIP_DESIGN_APPROACH_DOCUMENT = Object.freeze({
  AWAITING_SUBMISSION: 'awaiting_submission',
  NOT_APPLICABLE: 'not_applicable',
  SUBMITTED_BY_APPLICANT: 'submitted_by_applicant',
});

const NSIP_DOCUMENT_CASE_STAGE = Object.freeze({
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
});

const NSIP_FAST_TRACK_ADMISSION_DOCUMENT = Object.freeze({
  AWAITING_SUBMISSION: 'awaiting_submission',
  NOT_APPLICABLE: 'not_applicable',
  SUBMITTED_BY_APPLICANT: 'submitted_by_applicant',
});

const NSIP_INVOICE_STAGE = Object.freeze({
  ACCEPTANCE: 'acceptance',
  FINAL_EXAMINATION: 'final_examination',
  INITIAL_EXAMINATION: 'initial_examination',
  PRE_ACCEPTANCE: 'pre_acceptance',
  PRE_EXAMINATION: 'pre_examination',
});

const NSIP_LANGUAGE = Object.freeze({
  ENGLISH: 'English',
  WELSH: 'Welsh',
});

const NSIP_MAP_ZOOM_LEVEL = Object.freeze({
  BOROUGH: 'borough',
  CITY: 'city',
  COUNTRY: 'country',
  COUNTY: 'county',
  DISTRICT: 'district',
  JUNCTION: 'junction',
  NONE: 'none',
  REGION: 'region',
  TOWN: 'town',
});

const NSIP_MATURE_OUTLINE_CONTROL_DOCUMENT = Object.freeze({
  AWAITING_SUBMISSION: 'awaiting_submission',
  NOT_APPLICABLE: 'not_applicable',
  SUBMITTED_BY_APPLICANT: 'submitted_by_applicant',
});

const NSIP_MEETING_TYPE = Object.freeze({
  EVIDENCE_PLAN: 'evidence_plan',
  PROJECT: 'project',
});

const NSIP_MULTIPARTY_APPLICATION_CHECK_DOCUMENT = Object.freeze({
  AWAITING_SUBMISSION: 'awaiting_submission',
  NOT_APPLICABLE: 'not_applicable',
  SUBMITTED_BY_APPLICANT: 'submitted_by_applicant',
});

const NSIP_NEW_MATURITY = Object.freeze({
  A: 'a',
  B: 'b',
  C: 'c',
  D: 'd',
  E: 'e',
  F: 'f',
  G: 'g',
});

const NSIP_ORIGIN = Object.freeze({
  CITIZEN: 'citizen',
  LPA: 'lpa',
  OGD: 'ogd',
  PINS: 'pins',
});

const NSIP_PLANNING_INSPECTORATE_ROLE = Object.freeze({
  ADVISOR: 'advisor',
  FACILITATOR: 'facilitator',
  OBSERVER: 'observer',
});

const NSIP_POLICY_COMPLIANCE_DOCUMENT = Object.freeze({
  AWAITING_SUBMISSION: 'awaiting_submission',
  NOT_APPLICABLE: 'not_applicable',
  SUBMITTED_BY_APPLICANT: 'submitted_by_applicant',
});

const NSIP_PRINCIPAL_AREA_DISAGREEMENT_SUMMARY_STMT = Object.freeze({
  AWAITING_SUBMISSION: 'awaiting_submission',
  NOT_APPLICABLE: 'not_applicable',
  SUBMITTED_BY_APPLICANT: 'submitted_by_applicant',
});

const NSIP_PROJECT_TYPE = Object.freeze({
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
});

const NSIP_PUBLIC_SECTOR_EQUALITY_DUTY = Object.freeze({
  AWAITING_SUBMISSION: 'awaiting_submission',
  NOT_APPLICABLE: 'not_applicable',
  SUBMITTED_BY_APPLICANT: 'submitted_by_applicant',
});

const NSIP_PUBLISH_STATUS = Object.freeze({
  PUBLISHED: 'published',
  UNPUBLISHED: 'unpublished',
});

const NSIP_PUBLISHED_STATUS = Object.freeze({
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
});

const NSIP_RECOMMENDATION = Object.freeze({
  RECOMMEND_CONSENT: 'recommend_consent',
  RECOMMEND_PARTIAL_CONSENT: 'recommend_partial_consent',
  RECOMMEND_REFUSAL: 'recommend_refusal',
});

const NSIP_REDACTED_STATUS = Object.freeze({
  AI_REDACTION_FAILED: 'ai_redaction_failed',
  AI_SUGGESTIONS_REVIEW_REQUIRED: 'ai_suggestions_review_required',
  AI_SUGGESTIONS_REVIEWED: 'ai_suggestions_reviewed',
  AWAITING_AI_REDACTION: 'awaiting_ai_redaction',
  AWAITING_AI_SUGGESTIONS: 'awaiting_ai_suggestions',
  NO_REDACTION_REQUIRED: 'no_redaction_required',
  NOT_REDACTED: 'not_redacted',
  REDACTED: 'redacted',
});

const NSIP_REGIONS = Object.freeze({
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
});

const NSIP_REGISTER_FOR = Object.freeze({
  FAMILY_GROUP: 'FAMILY_GROUP',
  ORGANISATION: 'ORGANISATION',
  PERSON: 'PERSON',
});

const NSIP_REPRESENTATION_FROM = Object.freeze({
  AGENT: 'AGENT',
  ORGANISATION: 'ORGANISATION',
  PERSON: 'PERSON',
});

const NSIP_REPRESENTATION_TYPE = Object.freeze({
  ANOTHER_INDIVIDUAL: 'Another Individual',
  LOCAL_AUTHORITIES: 'Local Authorities',
  MEMBERS_OF_THE_PUBLIC_BUSINESSES: 'Members of the Public/Businesses',
  NON_STATUTORY_ORGANISATIONS: 'Non-Statutory Organisations',
  PARISH_COUNCILS: 'Parish Councils',
  PUBLIC_BUSINESSES: 'Public & Businesses',
  STATUTORY_CONSULTEES: 'Statutory Consultees',
});

const NSIP_SECTOR = Object.freeze({
  BC_BUSINESS_AND_COMMERCIAL: 'BC - Business and Commercial',
  EN_ENERGY: 'EN - Energy',
  TR_TRANSPORT: 'TR - Transport',
  WA_WATER: 'WA - Water',
  WS_WASTE: 'WS - Waste',
  WW_WASTE_WATER: 'WW - Waste Water',
});

const NSIP_SECURITY_CLASSIFICATION = Object.freeze({
  OFFICIAL: 'official',
  PUBLIC: 'public',
  SECRET: 'secret',
  TOP_SECRET: 'top-secret',
});

const NSIP_SOURCE_SYSTEM = Object.freeze({
  BACK_OFFICE_APPEALS: 'back-office-appeals',
  BACK_OFFICE_APPLICATIONS: 'back-office-applications',
  DCO_PORTAL: 'dco-portal',
  HORIZON: 'horizon',
  NI_FILE: 'ni_file',
  SHAREPOINT: 'sharepoint',
});

const NSIP_STAGE = Object.freeze({
  ACCEPTANCE: 'acceptance',
  DECISION: 'decision',
  DRAFT: 'draft',
  EXAMINATION: 'examination',
  POST_DECISION: 'post_decision',
  PRE_APPLICATION: 'pre_application',
  PRE_EXAMINATION: 'pre_examination',
  RECOMMENDATION: 'recommendation',
  WITHDRAWN: 'withdrawn',
});

const NSIP_STATUS = Object.freeze({
  ARCHIVED: 'archived',
  AWAITING_REVIEW: 'awaiting_review',
  DRAFT: 'draft',
  INVALID: 'invalid',
  PUBLISHED: 'published',
  REFERRED: 'referred',
  UNPUBLISHED: 'unpublished',
  VALID: 'valid',
  WITHDRAWN: 'withdrawn',
});

const NSIP_SUB_PROJECT_TYPE = Object.freeze({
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
});

const NSIP_SUBSCRIPTION_TYPE = Object.freeze({
  ALL_UPDATES: 'allUpdates',
  APPLICATION_DECIDED: 'applicationDecided',
  APPLICATION_SUBMITTED: 'applicationSubmitted',
  REGISTRATION_OPEN: 'registrationOpen',
});

const NSIP_TIER = Object.freeze({
  BASIC: 'basic',
  ENHANCED: 'enhanced',
  STANDARD: 'standard',
});

const NSIP_UPDATE_STATUS = Object.freeze({
  ARCHIVED: 'archived',
  DRAFT: 'draft',
  PUBLISHED: 'published',
  READY_TO_PUBLISH: 'ready-to-publish',
  READY_TO_UNPUBLISH: 'ready-to-unpublish',
  UNPUBLISHED: 'unpublished',
});

const NSIP_VIRUS_CHECK_STATUS = Object.freeze({
  AFFECTED: 'affected',
  NOT_SCANNED: 'not_scanned',
  SCANNED: 'scanned',
});

const PLAN_TYPE = Object.freeze({
  LOCAL_PLANS: 'local_plans',
  OTHER: 'other',
});

const REDACTION_STATUS = Object.freeze({
  REDACTED: 'redacted',
  UNREDACTED: 'unredacted',
});

const SERVICE_USER_TYPE = Object.freeze({
  AGENT: 'Agent',
  APPELLANT: 'Appellant',
  APPLICANT: 'Applicant',
  INTERESTED_PARTY: 'InterestedParty',
  REPRESENTATION_CONTACT: 'RepresentationContact',
  RULE_6_PARTY: 'Rule6Party',
  SUBSCRIBER: 'Subscriber',
});

const STATUS = Object.freeze({
  CHECKED: 'checked',
  DONOTPUBLISH: 'donotpublish',
  PUBLISHED: 'published',
  READYTOPUBLISH: 'readytopublish',
  UNCHECKED: 'unchecked',
});

/** @deprecated use APPEAL_UNDER_ACT_SECTION **/
const APPEAL_APPEAL_UNDER_ACT_SECTION = APPEAL_UNDER_ACT_SECTION;

const __dirname$1 = path.dirname(url.fileURLToPath((typeof document === 'undefined' ? require('u' + 'rl').pathToFileURL(__filename).href : (_documentCurrentScript && _documentCurrentScript.tagName.toUpperCase() === 'SCRIPT' && _documentCurrentScript.src || new URL('index.cjs', document.baseURI).href))));

const schemasPath = path.join(__dirname$1, '..', 'schemas');
const commandsPath = path.join(schemasPath, 'commands');
const appealsCommandsComponentsPath = path.join(commandsPath, 'appeals-components');

/**
 * Load all schemas from schemas and commands folders
 *
 * @returns {Promise<import('./index.js').LoadedSchemas>}
 */
async function loadAllSchemas() {
	return {
		schemas: await loadSchemas(schemasPath),
		commands: await loadSchemas(commandsPath),
		appealsComponents: await loadSchemas(appealsCommandsComponentsPath)
	};
}

/**
 * Load all schemas from schemas and commands folders
 *
 * @returns {import('./index.js').LoadedSchemas}
 */
function loadAllSchemasSync() {
	return {
		schemas: loadSchemasSync(schemasPath),
		commands: loadSchemasSync(commandsPath),
		appealsComponents: loadSchemasSync(appealsCommandsComponentsPath)
	};
}

exports.ADDRESS_TYPE = ADDRESS_TYPE;
exports.APPEAL_ALLOCATION_LEVEL = APPEAL_ALLOCATION_LEVEL;
exports.APPEAL_APPEAL_UNDER_ACT_SECTION = APPEAL_APPEAL_UNDER_ACT_SECTION;
exports.APPEAL_APPELLANT_PROCEDURE_PREFERENCE = APPEAL_APPELLANT_PROCEDURE_PREFERENCE;
exports.APPEAL_APPLICATION_DECISION = APPEAL_APPLICATION_DECISION;
exports.APPEAL_APPLICATION_MADE_UNDER_ACT_SECTION = APPEAL_APPLICATION_MADE_UNDER_ACT_SECTION;
exports.APPEAL_APPLICATION_PART_OR_WHOLE_DEVELOPMENT = APPEAL_APPLICATION_PART_OR_WHOLE_DEVELOPMENT;
exports.APPEAL_CASE_DECISION_OUTCOME = APPEAL_CASE_DECISION_OUTCOME;
exports.APPEAL_CASE_PROCEDURE = APPEAL_CASE_PROCEDURE;
exports.APPEAL_CASE_STAGE = APPEAL_CASE_STAGE;
exports.APPEAL_CASE_STATUS = APPEAL_CASE_STATUS;
exports.APPEAL_CASE_SUB_TYPE = APPEAL_CASE_SUB_TYPE;
exports.APPEAL_CASE_TYPE = APPEAL_CASE_TYPE;
exports.APPEAL_CASE_VALIDATION_OUTCOME = APPEAL_CASE_VALIDATION_OUTCOME;
exports.APPEAL_DEVELOPMENT_TYPE = APPEAL_DEVELOPMENT_TYPE;
exports.APPEAL_DISCONTINUANCE_NOTICE_SERVED_REASON = APPEAL_DISCONTINUANCE_NOTICE_SERVED_REASON;
exports.APPEAL_DOCUMENT_TYPE = APPEAL_DOCUMENT_TYPE;
exports.APPEAL_EIA_DEVELOPMENT_DESCRIPTION = APPEAL_EIA_DEVELOPMENT_DESCRIPTION;
exports.APPEAL_EIA_ENVIRONMENTAL_IMPACT_SCHEDULE = APPEAL_EIA_ENVIRONMENTAL_IMPACT_SCHEDULE;
exports.APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES = APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES;
exports.APPEAL_EVENT_STATUS = APPEAL_EVENT_STATUS;
exports.APPEAL_EVENT_TYPE = APPEAL_EVENT_TYPE;
exports.APPEAL_GROUP_C_CASE_TYPE = APPEAL_GROUP_C_CASE_TYPE;
exports.APPEAL_HAS_CASE_DECISION_OUTCOME = APPEAL_HAS_CASE_DECISION_OUTCOME;
exports.APPEAL_HAS_CASE_STATUS = APPEAL_HAS_CASE_STATUS;
exports.APPEAL_HAS_CASE_TYPE = APPEAL_HAS_CASE_TYPE;
exports.APPEAL_HAS_TYPE_OF_PLANNING_APPLICATION = APPEAL_HAS_TYPE_OF_PLANNING_APPLICATION;
exports.APPEAL_INVALID_OR_INCOMPLETE_DETAILS = APPEAL_INVALID_OR_INCOMPLETE_DETAILS;
exports.APPEAL_KNOWS_ALL_OWNERS = APPEAL_KNOWS_ALL_OWNERS;
exports.APPEAL_KNOWS_OTHER_OWNERS = APPEAL_KNOWS_OTHER_OWNERS;
exports.APPEAL_LINKED_CASE_STATUS = APPEAL_LINKED_CASE_STATUS;
exports.APPEAL_LPA_PROCEDURE_PREFERENCE = APPEAL_LPA_PROCEDURE_PREFERENCE;
exports.APPEAL_LPA_QUESTIONNAIRE_VALIDATION_OUTCOME = APPEAL_LPA_QUESTIONNAIRE_VALIDATION_OUTCOME;
exports.APPEAL_NOTIFICATION_METHOD = APPEAL_NOTIFICATION_METHOD;
exports.APPEAL_ORIGIN = APPEAL_ORIGIN;
exports.APPEAL_REDACTED_STATUS = APPEAL_REDACTED_STATUS;
exports.APPEAL_REPRESENTATION_STATUS = APPEAL_REPRESENTATION_STATUS;
exports.APPEAL_REPRESENTATION_TYPE = APPEAL_REPRESENTATION_TYPE;
exports.APPEAL_SOURCE = APPEAL_SOURCE;
exports.APPEAL_SOURCE_SYSTEM = APPEAL_SOURCE_SYSTEM;
exports.APPEAL_S_78_CASE_TYPE = APPEAL_S_78_CASE_TYPE;
exports.APPEAL_TYPE_OF_PLANNING_APPLICATION = APPEAL_TYPE_OF_PLANNING_APPLICATION;
exports.APPEAL_UNDER_ACT_SECTION = APPEAL_UNDER_ACT_SECTION;
exports.APPEAL_VIRUS_CHECK_STATUS = APPEAL_VIRUS_CHECK_STATUS;
exports.APPLICATION_CATEGORY = APPLICATION_CATEGORY;
exports.APPLICATION_DECISION_OUTCOME = APPLICATION_DECISION_OUTCOME;
exports.APPLICATION_EIA_SCREENING_OUTCOME = APPLICATION_EIA_SCREENING_OUTCOME;
exports.APPLICATION_EMAIL_STATUS = APPLICATION_EMAIL_STATUS;
exports.APPLICATION_PHASE = APPLICATION_PHASE;
exports.APPLICATION_PHASE_ID = APPLICATION_PHASE_ID;
exports.APPLICATION_PRE_APPLICATION_ADVICE_ID = APPLICATION_PRE_APPLICATION_ADVICE_ID;
exports.APPLICATION_PROCEDURE = APPLICATION_PROCEDURE;
exports.APPLICATION_REPRESENTATION_STATUS = APPLICATION_REPRESENTATION_STATUS;
exports.APPLICATION_REPRESENTED_CATEGORY = APPLICATION_REPRESENTED_CATEGORY;
exports.APPLICATION_REPRESENTED_TYPE = APPLICATION_REPRESENTED_TYPE;
exports.APPLICATION_STAGE = APPLICATION_STAGE;
exports.APPLICATION_STATUS = APPLICATION_STATUS;
exports.APPLICATION_SUBMITTED_FOR = APPLICATION_SUBMITTED_FOR;
exports.APPLICATION_SUBMITTED_RECEIVED_METHOD = APPLICATION_SUBMITTED_RECEIVED_METHOD;
exports.APPLICATION_SUB_TYPE = APPLICATION_SUB_TYPE;
exports.APPLICATION_S_62_A_APPLICANT_TYPE_ID = APPLICATION_S_62_A_APPLICANT_TYPE_ID;
exports.APPLICATION_S_62_A_APPLICATION_CATEGORY = APPLICATION_S_62_A_APPLICATION_CATEGORY;
exports.APPLICATION_S_62_A_APPLICATION_CATEGORY_ID = APPLICATION_S_62_A_APPLICATION_CATEGORY_ID;
exports.APPLICATION_S_62_A_APPLICATION_CLASSIFICATION = APPLICATION_S_62_A_APPLICATION_CLASSIFICATION;
exports.APPLICATION_S_62_A_APPLICATION_CLASSIFICATION_ID = APPLICATION_S_62_A_APPLICATION_CLASSIFICATION_ID;
exports.APPLICATION_S_62_A_APPLICATION_DECISION_OUTCOME = APPLICATION_S_62_A_APPLICATION_DECISION_OUTCOME;
exports.APPLICATION_S_62_A_APPLICATION_DECISION_OUTCOME_ID = APPLICATION_S_62_A_APPLICATION_DECISION_OUTCOME_ID;
exports.APPLICATION_S_62_A_APPLICATION_OUTCOME_TYPE = APPLICATION_S_62_A_APPLICATION_OUTCOME_TYPE;
exports.APPLICATION_S_62_A_APPLICATION_OUTCOME_TYPE_ID = APPLICATION_S_62_A_APPLICATION_OUTCOME_TYPE_ID;
exports.APPLICATION_S_62_A_APPLICATION_PROCEDURE = APPLICATION_S_62_A_APPLICATION_PROCEDURE;
exports.APPLICATION_S_62_A_APPLICATION_PROCEDURE_ID = APPLICATION_S_62_A_APPLICATION_PROCEDURE_ID;
exports.APPLICATION_S_62_A_APPLICATION_SPECIALISM = APPLICATION_S_62_A_APPLICATION_SPECIALISM;
exports.APPLICATION_S_62_A_APPLICATION_SPECIALISM_ID = APPLICATION_S_62_A_APPLICATION_SPECIALISM_ID;
exports.APPLICATION_S_62_A_APPLICATION_STAGE = APPLICATION_S_62_A_APPLICATION_STAGE;
exports.APPLICATION_S_62_A_APPLICATION_STAGE_ID = APPLICATION_S_62_A_APPLICATION_STAGE_ID;
exports.APPLICATION_S_62_A_APPLICATION_STATUS = APPLICATION_S_62_A_APPLICATION_STATUS;
exports.APPLICATION_S_62_A_APPLICATION_STATUS_ID = APPLICATION_S_62_A_APPLICATION_STATUS_ID;
exports.APPLICATION_S_62_A_APPLICATION_SUB_TYPE = APPLICATION_S_62_A_APPLICATION_SUB_TYPE;
exports.APPLICATION_S_62_A_APPLICATION_SUB_TYPE_ID = APPLICATION_S_62_A_APPLICATION_SUB_TYPE_ID;
exports.APPLICATION_S_62_A_APPLICATION_TYPE = APPLICATION_S_62_A_APPLICATION_TYPE;
exports.APPLICATION_S_62_A_APPLICATION_TYPE_ID = APPLICATION_S_62_A_APPLICATION_TYPE_ID;
exports.APPLICATION_S_62_A_INSPECTOR_BAND = APPLICATION_S_62_A_INSPECTOR_BAND;
exports.APPLICATION_S_62_A_INSPECTOR_BAND_ID = APPLICATION_S_62_A_INSPECTOR_BAND_ID;
exports.APPLICATION_S_62_A_SITE_AREA_ORIGINAL_UNIT_ID = APPLICATION_S_62_A_SITE_AREA_ORIGINAL_UNIT_ID;
exports.APPLICATION_S_62_A_SITE_VISIT_TYPE = APPLICATION_S_62_A_SITE_VISIT_TYPE;
exports.APPLICATION_S_62_A_SITE_VISIT_TYPE_ID = APPLICATION_S_62_A_SITE_VISIT_TYPE_ID;
exports.APPLICATION_TYPE = APPLICATION_TYPE;
exports.APPLICATION_UPDATE_STATUS = APPLICATION_UPDATE_STATUS;
exports.APPLICATION_WITHDRAWAL_REASON = APPLICATION_WITHDRAWAL_REASON;
exports.CASE_STAGE = CASE_STAGE;
exports.EVENT_LOCATION_TYPE = EVENT_LOCATION_TYPE;
exports.EVENT_TYPE = EVENT_TYPE;
exports.EXAMINATION_OUTCOME = EXAMINATION_OUTCOME;
exports.MESSAGE_EVENT_TYPE = MESSAGE_EVENT_TYPE;
exports.METHOD = METHOD;
exports.NSIP_CASE_TYPE = NSIP_CASE_TYPE;
exports.NSIP_CA_AND_TP_EVIDENCE = NSIP_CA_AND_TP_EVIDENCE;
exports.NSIP_DCO_STATUS = NSIP_DCO_STATUS;
exports.NSIP_DECISION = NSIP_DECISION;
exports.NSIP_DESIGN_APPROACH_DOCUMENT = NSIP_DESIGN_APPROACH_DOCUMENT;
exports.NSIP_DOCUMENT_CASE_STAGE = NSIP_DOCUMENT_CASE_STAGE;
exports.NSIP_FAST_TRACK_ADMISSION_DOCUMENT = NSIP_FAST_TRACK_ADMISSION_DOCUMENT;
exports.NSIP_INVOICE_STAGE = NSIP_INVOICE_STAGE;
exports.NSIP_LANGUAGE = NSIP_LANGUAGE;
exports.NSIP_MAP_ZOOM_LEVEL = NSIP_MAP_ZOOM_LEVEL;
exports.NSIP_MATURE_OUTLINE_CONTROL_DOCUMENT = NSIP_MATURE_OUTLINE_CONTROL_DOCUMENT;
exports.NSIP_MEETING_TYPE = NSIP_MEETING_TYPE;
exports.NSIP_MULTIPARTY_APPLICATION_CHECK_DOCUMENT = NSIP_MULTIPARTY_APPLICATION_CHECK_DOCUMENT;
exports.NSIP_NEW_MATURITY = NSIP_NEW_MATURITY;
exports.NSIP_ORIGIN = NSIP_ORIGIN;
exports.NSIP_PLANNING_INSPECTORATE_ROLE = NSIP_PLANNING_INSPECTORATE_ROLE;
exports.NSIP_POLICY_COMPLIANCE_DOCUMENT = NSIP_POLICY_COMPLIANCE_DOCUMENT;
exports.NSIP_PRINCIPAL_AREA_DISAGREEMENT_SUMMARY_STMT = NSIP_PRINCIPAL_AREA_DISAGREEMENT_SUMMARY_STMT;
exports.NSIP_PROJECT_SOURCE_SYSTEM = NSIP_PROJECT_SOURCE_SYSTEM;
exports.NSIP_PROJECT_TYPE = NSIP_PROJECT_TYPE;
exports.NSIP_PUBLIC_SECTOR_EQUALITY_DUTY = NSIP_PUBLIC_SECTOR_EQUALITY_DUTY;
exports.NSIP_PUBLISHED_STATUS = NSIP_PUBLISHED_STATUS;
exports.NSIP_PUBLISH_STATUS = NSIP_PUBLISH_STATUS;
exports.NSIP_RECOMMENDATION = NSIP_RECOMMENDATION;
exports.NSIP_REDACTED_STATUS = NSIP_REDACTED_STATUS;
exports.NSIP_REGIONS = NSIP_REGIONS;
exports.NSIP_REGISTER_FOR = NSIP_REGISTER_FOR;
exports.NSIP_REPRESENTATION_FROM = NSIP_REPRESENTATION_FROM;
exports.NSIP_REPRESENTATION_TYPE = NSIP_REPRESENTATION_TYPE;
exports.NSIP_SECTOR = NSIP_SECTOR;
exports.NSIP_SECURITY_CLASSIFICATION = NSIP_SECURITY_CLASSIFICATION;
exports.NSIP_SOURCE_SYSTEM = NSIP_SOURCE_SYSTEM;
exports.NSIP_STAGE = NSIP_STAGE;
exports.NSIP_STATUS = NSIP_STATUS;
exports.NSIP_SUBSCRIPTION_TYPE = NSIP_SUBSCRIPTION_TYPE;
exports.NSIP_SUB_PROJECT_TYPE = NSIP_SUB_PROJECT_TYPE;
exports.NSIP_TIER = NSIP_TIER;
exports.NSIP_UPDATE_STATUS = NSIP_UPDATE_STATUS;
exports.NSIP_VIRUS_CHECK_STATUS = NSIP_VIRUS_CHECK_STATUS;
exports.PLAN_TYPE = PLAN_TYPE;
exports.REDACTION_STATUS = REDACTION_STATUS;
exports.SERVICE_USER_TYPE = SERVICE_USER_TYPE;
exports.STATUS = STATUS;
exports.appealsCommandsComponentsPath = appealsCommandsComponentsPath;
exports.commandsPath = commandsPath;
exports.loadAllSchemas = loadAllSchemas;
exports.loadAllSchemasSync = loadAllSchemasSync;
exports.schemasPath = schemasPath;
