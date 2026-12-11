// Source: the current UK site (duca-pumps.co.uk), operated by Secon Solar Ltd.
// Copied verbatim from the live pages on 11 December 2026; do not edit the wording without Secon's approval.

export type LegalBlock =
  | { type: "h"; text: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] };

export const warranty: LegalBlock[] = [
  {
    "type": "h",
    "text": "Warranty Terms & Conditions"
  },
  {
    "type": "h",
    "text": "1. Scope of Warranty"
  },
  {
    "type": "p",
    "text": "DUCA guarantees that all products purchased and installed by a registered industry professional supplied are free from defects in material and workmanship for a period of 24 months from the date of invoice, provided that the product is installed, operated, and maintained in accordance with DUCA’s technical instructions and good industry practice."
  },
  {
    "type": "p",
    "text": "Products purchased and installed by non-qualified professionals are warrantied for a period of 12 months from the date of invoice."
  },
  {
    "type": "p",
    "text": "A product is considered defective only if the failure arises from DUCA-related material, design, or manufacturing defects."
  },
  {
    "type": "p",
    "text": "The warranty does not cover material incompatibility arising from system conditions such as water composition, contamination, scaling, or chemical exposure unless this was confirmed in writing by DUCA beforehand."
  },
  {
    "type": "h",
    "text": "2. Warranty Exclusions"
  },
  {
    "type": "p",
    "text": "This warranty does not apply in the following cases:"
  },
  {
    "type": "list",
    "items": [
      "Normal wear and tear.",
      "Accidental, improper, or wilful damage.",
      "Misuse or installation in an unsuitable environment.",
      "Incorrect electrical connections, improper supply voltage, cavitation, dry running, insufficient water, water quality or system-related failures.",
      "Damage caused by sand, debris, abrasive materials, corrosion due to saline water, chemical or electrolytic action.",
      "Unauthorized modifications, disassembly, or repairs performed by non-authorized persons.",
      "Failure resulting from non-compliance with installation manuals, pump curves, or general operating instructions.",
      "Products contaminated with hazardous, toxic, or unknown liquids without proper declaration."
    ]
  },
  {
    "type": "h",
    "text": "3. Warranty Claim Conditions"
  },
  {
    "type": "p",
    "text": "For any warranty claim to be valid:"
  },
  {
    "type": "list",
    "items": [
      "Customer must notify DUCA (or their authorised agent) within 30 days from the date the defect is discovered.",
      "Defective products must be returned together with:",
      "Proof of purchase (invoice)",
      "Installation date",
      "Description of the failure",
      "Photos/videos when applicable.",
      "Products may not be disassembled before DUCA’s inspection.",
      "DUCA reserves the right to request additional information.",
      "Products exposed to hazardous liquids must include a cleanliness declaration.",
      "Water samples for testing may be requested. Water testing will be charged to the customer but credited if the water quality is found not to be detrimental to the product."
    ]
  },
  {
    "type": "h",
    "text": "4. Remedy of Defects"
  },
  {
    "type": "p",
    "text": "If DUCA confirms a defect within the warranty period, DUCA will, at its discretion:"
  },
  {
    "type": "list",
    "items": [
      "Repair the product, or",
      "Replace the product, or",
      "Provide an equivalent product if the original model is no longer available."
    ]
  },
  {
    "type": "p",
    "text": "The original warranty period continues and does not restart after repair or replacement."
  },
  {
    "type": "p",
    "text": "For returned products, credits will only be issued upon completion of the unit testing."
  },
  {
    "type": "h",
    "text": "5. Limitations of Liability"
  },
  {
    "type": "p",
    "text": "DUCA is not liable for:"
  },
  {
    "type": "list",
    "items": [
      "Loss of profit,",
      "Business interruption,",
      "Loss of contracts,",
      "Loss of data,",
      "Consequential or indirect damages."
    ]
  },
  {
    "type": "p",
    "text": "DUCA’s total liability shall not exceed 30% of the invoice value of the defective product(s)."
  },
  {
    "type": "p",
    "text": "Nothing limits DUCA’s liability for death or injury caused by negligence or fraud."
  },
  {
    "type": "h",
    "text": "6. Third-Party Products"
  },
  {
    "type": "p",
    "text": "Products sold by DUCA but manufactured by third parties are subject to the manufacturer's warranty unless stated otherwise."
  },
  {
    "type": "h",
    "text": "7. Consumer Rights"
  },
  {
    "type": "p",
    "text": "End-users may rely on local consumer protection laws where applicable."
  },
  {
    "type": "h",
    "text": "8. Repair Period"
  },
  {
    "type": "p",
    "text": "If a defect cannot be repaired, DUCA may temporarily replace the product. Repair time is added to the warranty period."
  }
];

export const delivery: LegalBlock[] = [
  {
    "type": "h",
    "text": "Delivery"
  },
  {
    "type": "p",
    "text": "We offer free delivery on all of our orders."
  },
  {
    "type": "p",
    "text": "Orders are shipped Monday-Friday via DPD."
  },
  {
    "type": "h",
    "text": "Online Delivery Areas"
  },
  {
    "type": "h",
    "text": "1-3 Working Days"
  },
  {
    "type": "list",
    "items": [
      "England/ Wales/ Isle of Wight",
      "Central Scotland & Borders (AB1-29, PA1-19, PH1-17, KA1-26, KA29-30)"
    ]
  },
  {
    "type": "h",
    "text": "3-5 Working Days"
  },
  {
    "type": "list",
    "items": [
      "Highlands & Islands (AB30-56, FK17-99, G83, HS1-99, all IV, KA27-28, all KW, PA20-78, PH18-50, ZE1-3)",
      "Isle of Man",
      "Northern Ireland"
    ]
  },
  {
    "type": "h",
    "text": "Returns"
  },
  {
    "type": "h",
    "text": "Cancellations and Returns."
  },
  {
    "type": "p",
    "text": "To cancel an order before despatch please email sales@duca-pumps.co.uk"
  },
  {
    "type": "p",
    "text": "If your order has been delivered, we will accept returned goods in an unused and resalable condition including original packaging within 30 days of delivery."
  },
  {
    "type": "p",
    "text": "If you wish to return any goods, please email sales@duca-pumps.co.uk for a return reference number. You are responsible for returning the goods, including any costs, please ensure the goods are well packaged before returning. We recommend using a tracked service, any items missing or damaged in transit when being returned to us will need to be claimed by you with your chosen delivery provider."
  },
  {
    "type": "h",
    "text": "Faulty goods"
  },
  {
    "type": "p",
    "text": "The warranty for the goods purchased from www.duca-pumps.co.uk is 24 months. If during the 24 months the goods appear to be faulty, please contact our technical team – tech@duca-pumps.co.uk with a description of the issue along with any evidence such as photos or videos. Proof of purchase will also be required with any claim for faulty goods. Our technical team will advise the next steps; further information can be found in our warranty policy. Goods which do not have a manufacturing defect will not be refunded."
  }
];

export const terms: LegalBlock[] = [
  {
    "type": "p",
    "text": "www.duca-pumps.co.uk is owned and operated by Secon Solar Limited."
  },
  {
    "type": "p",
    "text": "TERMS AND CONDITIONS OF SALE SECON SOLAR LIMITED - THESE TERMS & CONDITIONS RELATE TO CONSUMER SALES ONLY"
  },
  {
    "type": "p",
    "text": "In these terms and conditions (“the Terms”), the following words shall have these meanings:-“Company” Secon Solar Ltd whose registered office is at Unit F, Colima Avenue, Sunderland Enterprise Park, Sunderland, Tyne and Wear, SR5 3XB.“Goods” the goods (including any part of parts of them) and any Special Items (as defined below) which the Company is to supply to the Buyer in accordance with these Terms; “Buyer” the corporate entity firm or person seeking to purchase the Goods from the Company; “Contract” the contract for the sale by the Company and the purchase by the Buyer of the Goods on the Terms. “Special Items” goods ordered by the Buyer to a particular specification as identified in the Buyer’s order or an item identified on the Company’s quotation with the additional words ‘special item’."
  },
  {
    "type": "h",
    "text": "1. The Contract"
  },
  {
    "type": "p",
    "text": "1.1 All orders for Goods are placed and accepted by the Company only under these Terms to the exclusion of any other terms and conditions (including those which the Buyer might seek to impose in any other document including any purchase order, confirmation of order or specification submitted by the Buyer)."
  },
  {
    "type": "p",
    "text": "1.2 No variation of these Terms is permitted unless expressly accepted by a Director of the Company in writing."
  },
  {
    "type": "p",
    "text": "1.3 Each order or acceptance of a quotation for Goods by the Buyer to the Company shall be deemed an offer to buy Goods subject to these Terms. No order placed by the Buyer shall be deemed to be accepted by the Company until a written acknowledgment of order is issued by the Company or (if earlier) the Company delivers the Goods to the Buyer."
  },
  {
    "type": "p",
    "text": "1.4 The Buyer shall ensure that the terms of its order and any applicable specification are complete and accurate. Quotations are given on the basis that no Contract shall come into existence until the Company despatches an acknowledgment of order to the Buyer. Any quotation may be withdrawn at any time before receipt of the Buyer’s order and shall be deemed to be withdrawn if such is not received within 30 days from the date of quotation."
  },
  {
    "type": "p",
    "text": "1.5 The quantity and description of the Goods shall be as set out in the Company’s quotation and any item that the Company considers to be a Special Item will be marked as such."
  },
  {
    "type": "p",
    "text": "1.6 All samples, descriptive matter, specifications and advertising issued by the Company are for the sole purpose of giving an approximate idea of the Goods described in them. They shall not form part of the Contract and this is not a sale by sample."
  },
  {
    "type": "p",
    "text": "1.7 Unless we receive specific instructions to the contrary The Company shall be entitled to assume that anyone purchasing goods on the Buyers credit account is duly authorised and acting as an agent of the Buyer."
  },
  {
    "type": "p",
    "text": "1.8 In the instance of sole traders and partnerships The Company will only discuss details of an account with the principals /account holder, unless written authorisation to the contrary is received by The Company from the Buyer."
  },
  {
    "type": "p",
    "text": "1.9 Goods identified as special items are non refundable and non returnable unless agreed in writing by an authorised agent of The Company."
  },
  {
    "type": "p",
    "text": "1.9.1 The Company reserves the right to refuse to accept goods returned, however,at its discretion may accept goods back into stock and impose a re-stocking fee."
  },
  {
    "type": "h",
    "text": "2. Price"
  },
  {
    "type": "p",
    "text": "2.1 The price of the Goods shall be the Company’s quoted price or where no price has been quoted (or a quoted price is no longer valid) the Company’s [trade] list price at the date of delivery of the Goods. All prices quoted are valid for 30 days or until earlier acceptance by the Buyer, after which time they may be altered by the Company in accordance with the published trade list prices on . All prices are exclusive of VAT and all other costs and charges in relation to delivering the Goods to the Buyer including without limitation packaging, loading, unloading and insurance."
  },
  {
    "type": "p",
    "text": "2.2 Quotations are based on prices applicable to quantities of the Goods specified. In the event of orders being placed for lesser quantities of the Goods, the Company shall be entitled to adjust the price of the Goods as ordered to take account of the variation in quantity."
  },
  {
    "type": "h",
    "text": "3. Payment"
  },
  {
    "type": "p",
    "text": "3.1 For all non-credit account transactions payment is due in cash at the time of order or, at our discretion on delivery."
  },
  {
    "type": "h",
    "text": "4. Delivery"
  },
  {
    "type": "p",
    "text": "4.1 Unless otherwise agreed in writing by the Company, delivery of the Goods shall take place:"
  },
  {
    "type": "p",
    "text": "4.1.1 If the Buyer is collecting, when the Goods are made available for collection at the Company’s place of business or at the premises of the suppliers to the Company as the case may be; or"
  },
  {
    "type": "p",
    "text": "4.1.2 If the Company is delivering or arranging delivery, when the Goods are ready for unloading at the Buyer’s address or such other address notified by the Buyer to the Company in writing."
  },
  {
    "type": "p",
    "text": "4.2 The Buyer shall take delivery of the Goods within 14 days of the Company giving it notice that the Goods are ready for delivery."
  },
  {
    "type": "p",
    "text": "4.3 Any delivery dates specified for the Goods are estimates only. The Company will use reasonable endeavours to meet a delivery date but time of delivery is not a condition of the Contract."
  },
  {
    "type": "p",
    "text": "4.4 Subject to the other provisions of these Terms, the Company shall not be liable for any direct, indirect or consequential loss (which terms include without limitation pure economic loss, loss of profits, loss of business, depletion of goodwill and similar loss) costs, damages, charges or expenses whatsoever or howsoever arising caused by any delay in the delivery of the Goods."
  },
  {
    "type": "p",
    "text": "Notwithstanding that the Company may have delayed or failed to deliver the Goods (or any of them) promptly the Buyer shall be bound to accept delivery and to pay for the Goods in full provided that the Goods are delivered at any time within one month of the estimated delivery date."
  },
  {
    "type": "p",
    "text": "4.5 The Company may make delivery by instalments and supply a separate invoice in respect of each instalment. Each instalment (or separate order for Goods) shall be a separate Contract and no cancellation or termination of any one Contract relating to an instalment or separate order for Goods shall entitle the Buyer to repudiate or cancel any other Contract or instalment or separate order for Goods."
  },
  {
    "type": "p",
    "text": "4.6 The Buyer (or its representative or agent) shall sign the delivery ticket as acknowledgement of delivery and the Company is entitled to assume that any signature given at the address given for delivery is that of a duly authorised representative of the Buyer. The Buyer shall provide at its own expense adequate and appropriate manual labour and equipment for loading and unloading the Goods."
  },
  {
    "type": "p",
    "text": "4.7 If for any reason the Buyer fails to take delivery of the Goods when they are ready for collection or the Company is unable to deliver the Goods on time because the Buyer has not provided appropriate instructions, documents, licences or authorisations:"
  },
  {
    "type": "p",
    "text": "4.7.1 Risk in the Goods shall pass to the Buyer;"
  },
  {
    "type": "p",
    "text": "4.7.2 The Goods shall be deemed to have been delivered; and"
  },
  {
    "type": "p",
    "text": "4.7.3 The Company may store the Goods until delivery, whereupon the Buyer shall be liable for all related costs and expenses (including storage and insurance)."
  },
  {
    "type": "h",
    "text": "5. Inspection"
  },
  {
    "type": "p",
    "text": "5.1 The Buyer shall inspect the Goods upon delivery and shall within 3 working days of delivery notify the Company in writing of any errors in quantity or other failure to comply with the quotation given. If the Buyer fails to comply with these provisions the Goods shall be conclusively presumed to be in accordance with the Contract and the Buyer shall be deemed to have accepted the Goods."
  },
  {
    "type": "p",
    "text": "5.2 In all cases where the Company receives details of such errors in accordance with Clause 5.1 the Company shall be under no liability in respect thereof unless a reasonable opportunity to inspect the Goods is provided to the Company before any use is made thereof or any alteration or modification is made to the Goods by the Buyer."
  },
  {
    "type": "p",
    "text": "5.3 Subject to Clauses 5.1 and 5.2, the Company shall make good any shortage in the Goods and where appropriate replace the Goods, as soon as it is reasonably able to do so, but otherwise shall be under no liability whatsoever or howsoever arising from such errors in delivery."
  },
  {
    "type": "h",
    "text": "6. Title and Risk"
  },
  {
    "type": "p",
    "text": "6.1 Risk in the Goods shall pass to the Buyer at the time of delivery."
  },
  {
    "type": "p",
    "text": "6.2 The title to (or ownership of) the Goods sold by the Company to the Buyer shall remain with the Company until the Company has received in full (in cash or cleared funds):"
  },
  {
    "type": "p",
    "text": "6.2.1 the price plus VAT in full for those Goods; and"
  },
  {
    "type": "p",
    "text": "6.2.2 all other sums owed by the Buyer to the Company on any account or goods whatsoever."
  },
  {
    "type": "p",
    "text": "6.3 The Buyer is licensed by the Company to use or sell the Goods delivered to the Buyer in the ordinary course of business at full market value subject to the express condition that the entire proceeds of any sale are held in trust for the Company and are not mixed with other moneys or paid into an overdrawn bank account and shall at all times be identifiable as the Company’s money."
  },
  {
    "type": "p",
    "text": "6.4 Until ownership of the Goods passes to the Buyer in accordance with Clause 6.2:"
  },
  {
    "type": "p",
    "text": "6.4.1 the Buyer will hold the Goods and each of them on a fiduciary basis as bailee for the Company;"
  },
  {
    "type": "p",
    "text": "6.4.2 the Buyer shall keep the Goods separate and distinct from all other property of the Buyer and of third parties and in good and substantial repair and condition and be stored in such a way as to be clearly identifiable as belonging to the Company and the Buyer will not allow any interference with any identification marks or serial number on the Goods;"
  },
  {
    "type": "p",
    "text": "6.4.3 Without prejudice to any other rights the Company may at any time withdraw the power of sale and use contained in clause 6.3 by notice to the Buyer if the Buyer is in default for longer than 14 days in the payment of any sum whatsoever due to the Company whether in respect of the Goods or any other goods supplied at any time by it to the Buyer or if the Buyer is subject to any insolvency event described under Clause 3.7.2 or if the Company has genuine doubts as to the solvency of the Buyer."
  },
  {
    "type": "p",
    "text": "6.5 Until such time as ownership of the Goods passes from the Company to the Buyer, the Buyer shall place any of the Goods in its possession or under its control and unsold at the disposal of the Company and the Buyer hereby grants the Company and its employees, representatives or agents an irrevocable licence to enter upon any premises of the Buyer or any premises under the Buyer’s control or to which the Buyer has a right of access for the purpose of inspection, repossession and removal of such Goods at any time."
  },
  {
    "type": "h",
    "text": "7. Warranty"
  },
  {
    "type": "p",
    "text": "7.1 The Company warrants that it has title to and the unencumbered right to sell the Goods."
  },
  {
    "type": "p",
    "text": "7.2 Subject to Clause 8.2. no representation or warranty is given as to the suitability or fitness of the Goods for any particular purpose and the Buyer shall be wholly responsible and satisfy itself in this respect."
  },
  {
    "type": "p",
    "text": "7.3 If any defect caused by faulty design, manufacture, materials or workmanship (but not abnormal use, misuse or neglect by the Buyer) is discovered, the Company will in its absolute discretion either: repair the Goods at its own expense or; replace the Goods or; refund the purchase price of the Goods."
  },
  {
    "type": "p",
    "text": "7.4 The Buyer cannot claim the benefit of Clause 7.3 unless: the defect is discovered during the period of 3 months commencing with the date of despatch; the Buyer informs the Company of the relevant defect in writing within 3 working days of discovering it; and the Buyer returns the Goods to the Company at its own expense."
  },
  {
    "type": "p",
    "text": "7.5 The risk of loss or damage whilst the Goods are being returned will be borne by the Buyer."
  },
  {
    "type": "h",
    "text": "8 Limitation and Exclusion of Liability"
  },
  {
    "type": "p",
    "text": "8.1 Subject to Clauses 4 and 7, the following provisions set out the entire financial liability of the Company (including any liability for the acts or omissions of its employees, agents and sub-contractors) to the Buyer in respect of any breach of the Contract, any use made or resale by the Buyer of any of the Goods or of any product incorporating any of the Goods, any representation, statement or tortious act or omission including negligence arising under or in connection with the Contract."
  },
  {
    "type": "p",
    "text": "8.2 Subject as expressly provided in these Terms and save for the conditions implied by Sale of Goods Act no other terms, whether conditions, warranties or innominate terms, implied by statute or common law shall form part of this Contract and are excluded to the fullest extent permitted by law."
  },
  {
    "type": "p",
    "text": "8.3 Nothing in this Clause 8 shall be deemed to exclude or restrict the Company’s liability: for death or personal injury resulting from the Company’s negligence; under section 2(3) Consumer Protection Act 1987; for fraud or fraudulent misrepresentation; or for any other matter which it would be illegal for the Company to exclude or attempt to exclude its liability."
  },
  {
    "type": "p",
    "text": "8.4 The Company shall not be liable to the Buyer for any pure economic loss, loss of profit, loss of business, depletion of goodwill or otherwise, in each case whether direct, indirect or consequential, or any claims for consequential compensation whatsoever (howsoever caused) arising out of or in connection with (including arising from the Company’s negligence) this Contract."
  },
  {
    "type": "p",
    "text": "8.5 Without prejudice to any other provision of this Contract, in any event the Company’s total liability for any one claim or for the total of all claims arising from any one act or default of the Company (whether arising from the Company’s negligence or otherwise) shall not exceed the contract price of the Goods. The Company is willing to undertake the additional liability to that provided by this clause if a higher selling price for the Goods is agreed between the parties."
  },
  {
    "type": "p",
    "text": "8.6 Each of the sub-clauses in Clause 8 is to be treated as separate and independent and capable of severance."
  },
  {
    "type": "h",
    "text": "9 Force Majeure"
  },
  {
    "type": "p",
    "text": "The Company shall not be liable for any failure to perform its obligations under the Contract including cancelling an order, deferring the date of delivery or reducing the volume of the goods ordered if the Company has been prevented or delayed in carrying out its business due to circumstances or events outside its reasonable control including without limitation an Act of God, war, terrorism, riot, explosion, extreme weather conditions, fire, flood, strikes, lockouts, acts, restrictions, bye laws, prohibitions or measures of any kind on the part of any governmental, parliamentary or local authority accidents and shortage of materials, labour or manufacturing facilities. If the event in question carries on for a continuous period in excess of [90] days, the Buyer may give notice in writing to withdraw the order for Goods."
  },
  {
    "type": "h",
    "text": "10 General"
  },
  {
    "type": "p",
    "text": "10.1 Any notice to be given hereunder shall be in writing and shall be delivered by hand, first class post or fax to the party concerned at its address specified overleaf or such other address as that party may from time to time notify in writing and shall be deemed to have been served on the day of delivery if by hand, two days after posting (excluding weekends and bank and public holidays) if sent by post, or at the time of transmission if sent by facsimile transmission on a working day prior to 4.00pm or otherwise on the next working day."
  },
  {
    "type": "p",
    "text": "10.2 If any provision of the Contract is found by any court, tribunal or administrative body of competent jurisdiction to be illegal, void, voidable, unenforceable or unreasonable in whole or in part, it shall to the extent of such illegality, voidness, voidability, unenforceability or unreasonableness be deemed severable and the remaining provisions of the Contract and the remainder of such provision affected shall remain in full force and effect."
  },
  {
    "type": "p",
    "text": "10.3 Failure or delay by the Company in enforcing or partially enforcing any provision of this Contract shall not be construed as a waiver of any of its rights under the Contract. Any waiver by the Company of any breach of, or default under, any provision of the Contract by the Buyer shall not be deemed a waiver of any subsequent breach or default and shall in no way affect the other terms of the Contract."
  },
  {
    "type": "p",
    "text": "10.7 If the Buyer is domiciled in Scotland (according to the Civil Jurisdiction and Judgments Act 1982) or the Goods are delivered to the Buyer in Scotland, the Company may elect that the Contract shall be governed by and construed in accordance with Scottish law and/or all disputes arising in connection with the Contract shall be submitted to the jurisdiction of the Scottish Courts."
  },
  {
    "type": "p",
    "text": "10.8 A reference to a statute, statutory provision or subordinated legislation is a reference to it as it is in force from time to time, taking account of any amendment or re-enactment and includes any statute, statutory provision or subordinate legislation which it amends or re- enacts notice to the Guarantor, its parent or ultimate parent company or any subsidiary of the ultimate parent company."
  },
  {
    "type": "h",
    "text": "11 Assignment"
  },
  {
    "type": "p",
    "text": "The Company may assign the Contract or any part of it to a third party. The Buyer shall not be entitled to assign the Contract or any part of it without the prior written consent of the Company."
  },
  {
    "type": "h",
    "text": "12 No Rights to Third Parties"
  },
  {
    "type": "p",
    "text": "Subject to Condition 25, the parties to the Contract do not intend that any of it terms are enforceable by virtue of the Contract (Rights of Third Parties) Act 1999 by any person that is not a party to it."
  },
  {
    "type": "p",
    "text": "13 The parties to this Contract do not intend that any provision of the Contract shall be enforceable by virtue of the Contracts (Rights of Third Parties) Act 1999 by any person that is not a party to it."
  },
  {
    "type": "p",
    "text": "16 Subject to Clause 10.7, the Contract shall be governed by and construed in accordance with English law and all disputes arising in connection with the Contract shall be submitted to the jurisdiction of the English Courts."
  },
  {
    "type": "p",
    "text": "Registered Office: Secon Solar Ltd., Unit F, Colima Avenue, Sunderland Enterprise Park, Sunderland, Tyne and Wear SR5 3XB | Registered in England No. 4826392 | VAT Registered No. GB262286205"
  }
];

export const modernSlavery: LegalBlock[] = [
  {
    "type": "p",
    "text": "Modern slavery is a crime and a violation of fundamental human rights. It takes various forms, such as slavery, servitude, forced and compulsory labour and human trafficking, all of which have in common the deprivation of a person’s liberty by another in order to exploit them for personal or commercial gain."
  },
  {
    "type": "p",
    "text": "Secon Solar Ltd (The Company) has a zero-tolerance approach to modern slavery, and we are committed to acting ethically and with integrity in all our business dealings and relationships and to implementing and enforcing effective systems and controls to ensure modern slavery is not taking place anywhere in our own business or in any of our supply chains."
  },
  {
    "type": "p",
    "text": "We are also committed to ensuring there is transparency in our own business and in our approach to tackling modern slavery throughout our supply chains, consistent with our disclosure obligations under the Modern Slavery Act 2015."
  },
  {
    "type": "p",
    "text": "We expect the same high standards from all of our contractors, suppliers and other business partners, and as part of our contracting processes, in the coming year we will include specific prohibitions against the use of forced, compulsory or trafficked labour, or anyone held in slavery or servitude, whether adults or children, and we expect that our suppliers will hold their own suppliers to the same high standards."
  },
  {
    "type": "p",
    "text": "This policy applies to all persons working for us or on our behalf in any capacity, including employees at all levels, directors, officers, agency workers, seconded workers, volunteers, interns, agents, contractors, external consultants, third-party representatives and business partners."
  },
  {
    "type": "p",
    "text": "This policy does not form part of any employee’s contract of employment and we may amend it at any time."
  },
  {
    "type": "h",
    "text": "Responsibility for the policy"
  },
  {
    "type": "p",
    "text": "The Company has overall responsibility for ensuring this policy complies with our legal and ethical obligations, and that all those under our control comply with it."
  },
  {
    "type": "p",
    "text": "The Company has primary and day-to-day responsibility for implementing this policy, monitoring its use and effectiveness, dealing with any queries about it, and auditing internal control systems and procedures to ensure they are effective in countering modern slavery."
  },
  {
    "type": "p",
    "text": "Management at all levels are responsible for ensuring those reporting to them understand and comply with this policy and are given adequate and regular training on it and the issue of modern slavery in supply chains. You are invited to comment on this policy and suggest ways in which it might be improved. Comments, suggestions and queries are encouraged and should be addressed to the Managing Director."
  },
  {
    "type": "h",
    "text": "Compliance with the policy"
  },
  {
    "type": "p",
    "text": "You must ensure that you read, understand and comply with this policy."
  },
  {
    "type": "p",
    "text": "The prevention, detection and reporting of modern slavery in any part of our business or supply chains is the responsibility of all those working for us or under our control. You are required to avoid any activity that might lead to, or suggest, a breach of this policy. You must notify your line manager OR a company Director as soon as possible if you believe or suspect that a conflict with this policy has occurred or may occur in the future."
  },
  {
    "type": "p",
    "text": "You are encouraged to raise concerns about any issue or suspicion of modern slavery in any parts of our business or supply chains of any supplier tier at the earliest possible stage. If you believe or suspect a breach of this policy has occurred or that it may occur, you must notify your line manager or company Director as soon as possible."
  },
  {
    "type": "p",
    "text": "You should note that where appropriate, and with the welfare and safety of local workers as a priority, we will give support and guidance to our suppliers to help them address coercive, abusive and exploitative work practices in their own business and supply chains."
  },
  {
    "type": "p",
    "text": "If you are unsure about whether a particular act, the treatment of workers more generally, or their working conditions within any tier of our supply chains constitutes any of the various forms of modern slavery, raise it with your line manager or company Director."
  },
  {
    "type": "p",
    "text": "We aim to encourage openness and will support anyone who raises genuine concerns in good faith under this policy, even if they turn out to be mistaken. We are committed to ensuring no one suffers any detrimental treatment as a result of reporting in good faith their suspicion that modern slavery of whatever form is or may be taking place in any part of our own business or in any of our supply chains."
  },
  {
    "type": "p",
    "text": "Detrimental treatment includes dismissal, disciplinary action, threats or other unfavourable treatment connected with raising a concern."
  },
  {
    "type": "p",
    "text": "If you believe that you have suffered any such treatment, you should inform your line manager immediately. If the matter is not remedied, and you are an employee, you should raise it formally using our Grievance Procedure, which can be found in the current employee handbook."
  },
  {
    "type": "h",
    "text": "Communication & awareness of this policy"
  },
  {
    "type": "p",
    "text": "Training on this policy, and on the risk our business faces from modern slavery in its supply chains, forms part of the induction process for all individuals who work for us, and updates will be provided using established methods of communication between the business and you. Our zero-tolerance approach to modern slavery must be communicated to all suppliers, contractors and business partners at the outset of our business relationship with them and reinforced as appropriate thereafter."
  },
  {
    "type": "h",
    "text": "Breaches of this policy"
  },
  {
    "type": "p",
    "text": "Any employee who breaches this policy will face disciplinary action, which could result in dismissal for misconduct or gross misconduct. We may terminate our relationship with other individuals and organisations working on our behalf if they breach this policy."
  }
];

