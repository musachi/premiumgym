// src/client-assessments/dto/update-client-assessment.dto.ts

import { PartialType } from '@nestjs/swagger';
import { CreateClientAssessmentDto } from './create-client-assessment.dto';

export class UpdateClientAssessmentDto extends PartialType(CreateClientAssessmentDto) {}