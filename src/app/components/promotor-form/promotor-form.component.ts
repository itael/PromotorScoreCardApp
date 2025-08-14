import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NavigationComponent } from '../shared/navigation/navigation.component';

export interface PromotorData {
  id?: string;
  nombrePromotor: string;
  ruta: string;
  diaVisita: number;
  fecha: string;
  // MEDICION VVS
  medicionVVS: {
    identificaSegmento: number;
    sePresentaPorNombre: number;
    revisaInventarios: number;
    realizaSugerido: number;
    priorizaSurtido: number;
    mejoraExhibicion: number;
    realizaVenta: number;
    kpi1: number;
  };
  territorioCubierto: string;
  region: string;
  nombreDesarrollador: string;
  puesto: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface EvaluationRow {
  no: number;
  identificaSegmento: string;
  sePresentaSaluda: string;
  revisaInventarios: string;
  realizaSugerido: string;
  priorizaSurtido: string;
  mejoraExhibicion: string;
  realizaVenta: string;
  exhibicion: string;
  kpi1: string;
  kpi2: string;
  monto: string;
  observaciones: string;
}

@Component({
  selector: 'app-promotor-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NavigationComponent],
  template: `
    <div class="promotor-form-container">
      <app-navigation></app-navigation>
      
      <div class="content-wrapper">
        <header class="page-header">
          <h1>Registro de Promotor</h1>
          <div class="step-indicator">
            Paso {{ currentStep }} de {{ totalSteps }}
          </div>
        </header>

        <!-- Step Progress Bar -->
        <div class="progress-bar">
          <div 
            class="progress-fill" 
            [style.width.%]="(currentStep / totalSteps) * 100"
          ></div>
        </div>

        <!-- Form Container -->
        <div class="form-container">
          <form (ngSubmit)="handleSubmit()" #promotorForm="ngForm">
            
            <!-- Step 1: Basic Information -->
            <div *ngIf="currentStep === 1" class="step-content">
              <div class="align-center">
                <h2>Información Básica del Promotor</h2>
              </div>

              <!-- First Row -->
              <div class="form-row">
                <div class="form-group">
                  <label for="nombrePromotor">Nombre del Promotor *</label>
                  <input 
                    type="text" 
                    id="nombrePromotor"
                    name="nombrePromotor"
                    [(ngModel)]="formData.nombrePromotor" 
                    required
                    #nombrePromotor="ngModel"
                    class="form-control"
                    placeholder="Ingrese el nombre completo del promotor"
                  >
                  <div *ngIf="nombrePromotor.invalid && nombrePromotor.touched" class="error">
                    El nombre del promotor es requerido
                  </div>
                </div>

                <div class="form-group">
                  <label for="ruta">Ruta *</label>
                  <input 
                    type="text" 
                    id="ruta"
                    name="ruta"
                    [(ngModel)]="formData.ruta" 
                    required
                    #ruta="ngModel"
                    class="form-control"
                    placeholder="Ingrese la ruta asignada"
                  >
                  <div *ngIf="ruta.invalid && ruta.touched" class="error">
                    La ruta es requerida
                  </div>
                </div>
              </div>

              <!-- Second Row -->
              <div class="form-row">
                <div class="form-group">
                  <label for="diaVisita">Día de Visita *</label>
                  <select 
                    id="diaVisita"
                    name="diaVisita"
                    [(ngModel)]="formData.diaVisita" 
                    required
                    #diaVisita="ngModel"
                    class="form-control"
                  >
                    <option value="">Seleccione un día</option>
                    <option value="1">1 - Lunes</option>
                    <option value="2">2 - Martes</option>
                    <option value="3">3 - Miércoles</option>
                    <option value="4">4 - Jueves</option>
                    <option value="5">5 - Viernes</option>
                    <option value="6">6 - Sábado</option>
                  </select>
                  <div *ngIf="diaVisita.invalid && diaVisita.touched" class="error">
                    Debe seleccionar un día de visita
                  </div>
                </div>

                <div class="form-group">
                  <label for="fecha">Fecha *</label>
                  <input 
                    type="date" 
                    id="fecha"
                    name="fecha"
                    [(ngModel)]="formData.fecha" 
                    required
                    #fecha="ngModel"
                    class="form-control"
                  >
                  <div *ngIf="fecha.invalid && fecha.touched" class="error">
                    La fecha es requerida
                  </div>
                </div>
              </div>

              <!-- Third Row -->
              <div class="form-row">
                <div class="form-group">
                  <label for="territorioCubierto">Territorio Cubierto *</label>
                  <input 
                    id="territorioCubierto"
                    name="territorioCubierto"
                    [(ngModel)]="formData.territorioCubierto" 
                    required
                    #territorioCubierto="ngModel"
                    class="form-control"
                    placeholder="Describa el territorio que cubre el promotor"
                  />
                  <div *ngIf="territorioCubierto.invalid && territorioCubierto.touched" class="error">
                    La descripción del territorio es requerida
                  </div>
                </div>

                <div class="form-group">
                  <label for="region">Región *</label>
                  <select 
                    id="region"
                    name="region"
                    [(ngModel)]="formData.region" 
                    required
                    #region="ngModel"
                    class="form-control"
                  >
                    <option value="">Seleccione una región</option>
                    <option value="M">M - Metropolitana</option>
                    <option value="O">O - Occidente</option>
                    <option value="A">A - Atlántico</option>
                    <option value="R">R - Región Central</option>
                    <option value="N">N - Norte</option>
                  </select>
                  <div *ngIf="region.invalid && region.touched" class="error">
                    Debe seleccionar una región
                  </div>
                </div>
              </div>

              <!-- Fourth Row -->
              <div class="form-row">
                <div class="form-group">
                  <label for="nombreDesarrollador">Nombre del Desarrollador *</label>
                  <input 
                    type="text" 
                    id="nombreDesarrollador"
                    name="nombreDesarrollador"
                    [(ngModel)]="formData.nombreDesarrollador" 
                    required
                    #nombreDesarrollador="ngModel"
                    class="form-control"
                    placeholder="Ingrese el nombre del desarrollador responsable"
                  >
                  <div *ngIf="nombreDesarrollador.invalid && nombreDesarrollador.touched" class="error">
                    El nombre del desarrollador es requerido
                  </div>
                </div>

                <div class="form-group">
                  <label for="puesto">Puesto *</label>
                  <input 
                    type="text" 
                    id="puesto"
                    name="puesto"
                    [(ngModel)]="formData.puesto" 
                    required
                    #puesto="ngModel"
                    class="form-control"
                    placeholder="Ingrese el puesto o cargo"
                  >
                  <div *ngIf="puesto.invalid && puesto.touched" class="error">
                    El puesto es requerido
                  </div>
                </div>
              </div>
            </div>

            <!-- Step 2: MEDICION VVS -->
            <div *ngIf="currentStep === 2" class="step-content">
              <div class="vvs-header">
                <h2>MEDICION VVS</h2>
                <button 
                  type="button" 
                  (click)="toggleVvsGrid()" 
                  class="btn btn-toggle"
                  [class.btn-success]="!showVvsGrid"
                  [class.btn-danger]="showVvsGrid"
                >
                  {{ showVvsGrid ? 'Ocultar Información' : 'Mostrar Información' }}
                </button>
              </div>
              
              <div class="vvs-grid" *ngIf="showVvsGrid">
                <div class="vvs-column">
                  <h3>Criterios de Evaluación</h3>
                  
                  <div class="vvs-item">
                    <div class="vvs-info">
                      <span class="vvs-key">S</span>
                      <span class="vvs-description">Identifica Correctamente el segmento de cliente visitado (A, B, o C)</span>
                    </div>
                  </div>

                  <div class="vvs-item">
                    <div class="vvs-info">
                      <span class="vvs-key">V</span>
                      <span class="vvs-description">Se presenta por Nombre y saluda al cliente por su nombre</span>
                    </div>
                  </div>

                  <div class="vvs-item">
                    <div class="vvs-info">
                      <span class="vvs-key">V</span>
                      <span class="vvs-description">Revisa y limpia inventarios en el punto de venta</span>
                    </div>
                  </div>

                  <div class="vvs-item">
                    <div class="vvs-info">
                      <span class="vvs-key">V</span>
                      <span class="vvs-description">Realiza sugerido de Venta</span>
                    </div>
                  </div>

                  <div class="vvs-item">
                    <div class="vvs-info">
                      <span class="vvs-key">V</span>
                      <span class="vvs-description">Prioriza Surtido con base a segmento (A, B o C)</span>
                    </div>
                  </div>

                  <div class="vvs-item">
                    <div class="vvs-info">
                      <span class="vvs-key">V</span>
                      <span class="vvs-description">Mejora exhibición en el punto de venta</span>
                    </div>
                  </div>

                  <div class="vvs-item">
                    <div class="vvs-info">
                      <span class="vvs-key">KPI</span>
                      <span class="vvs-description">Realiza venta</span>
                    </div>
                  </div>

                  <div class="vvs-item">
                    <div class="vvs-info">
                      <span class="vvs-key">KPI</span>
                      <span class="vvs-description">Indicador adicional</span>
                    </div>
                  </div>
                </div>

                <div class="vvs-column">
                  <h3>Comentarios</h3>
                  
                  <div class="comments-section">
                    <div class="comment-block">
                      <h4>Segmentos:</h4>
                      <ul>
                        <li><strong>C:</strong> 1 Refrigeradora / 1 display de mostrador</li>
                        <li><strong>B:</strong> 2 refrigeradoras, 2 exhibidor de piso</li>
                        <li><strong>A:</strong> 3 Refrigeradoras y 3 exhibidores de piso</li>
                      </ul>
                    </div>

                    <div class="comment-block">
                      <h4>Lugar de Exhibición:</h4>
                      <p>Máximo 50cm del área de transacción (Hot Spot y limpieza), arriba del mostrador.</p>
                    </div>

                    <div class="comment-block">
                      <h4>PRECIOS:</h4>
                      <p>Implementación de Rótulos de precios.</p>
                    </div>

                    <div class="comment-block">
                      <h4>Portafolio Segmento:</h4>
                      <ul>
                        <li><strong>C:</strong> Snk Mini, Orbit</li>
                        <li><strong>B:</strong> Lucas, Skwinkles, Doublemint</li>
                        <li><strong>A:</strong> Barras: Snicker, M&Ms, Skittles</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Evaluation Table -->
              <div class="evaluation-container">
                <div class="evaluation-header">
                <h3>Tabla de Evaluación de Mediciones</h3>
                  <button 
                    type="button" 
                    (click)="addEvaluationRow()" 
                    class="btn btn-primary btn-add-row"
                  >
                    + Agregar Fila
                  </button>
                </div>
                <div class="table-responsive" [class.scrollable]="evaluationRows.length > 15">
                  <table class="evaluation-table">
                    <thead>
                      <tr>
                        <th rowspan="2">NO</th>
                        <th rowspan="2">Identifica Segmento <br>(Surtido)</th>
                        <th rowspan="2">Se presenta y Saluda por nombre<br>(Venta)</th>
                        <th rowspan="2">Revisa y limpia inventarios en PDV<br>(Visibilidad)</th>
                        <th rowspan="2">Realiza sugerido de Venta <br>(Venta)</th>
                        <th rowspan="2">Prioriza surtido con base a segmento<br>(Surtido)</th>
                        <th rowspan="2">Mejora exhibición en el PDV <br>(Visibilidad)</th>
                        <th rowspan="2">VENTA <br>(KPI)</th>
                        <th rowspan="2">EXHIBICIÓN <br>(KPI)</th>
                        <th rowspan="2">MONTO</th>
                        <th rowspan="2">OBSERVACIONES </th>
                        <th rowspan="2">ACCIONES </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr *ngFor="let row of evaluationRows; let i = index; trackBy: trackByRowNo">
                        <td class="row-number">{{ row.no }}</td>
                        <td>
                          <div class="radio-group">
                            <label><input type="radio" [name]="'identifica_' + row.no" value="SI" [(ngModel)]="row.identificaSegmento"> SI</label>
                            <label><input type="radio" [name]="'identifica_' + row.no" value="NO" [(ngModel)]="row.identificaSegmento"> NO</label>
                          </div>
                        </td>
                        <td>
                          <div class="radio-group">
                            <label><input type="radio" [name]="'presenta_' + row.no" value="SI" [(ngModel)]="row.sePresentaSaluda"> SI</label>
                            <label><input type="radio" [name]="'presenta_' + row.no" value="NO" [(ngModel)]="row.sePresentaSaluda"> NO</label>
                          </div>
                        </td>
                        <td>
                          <div class="radio-group">
                            <label><input type="radio" [name]="'revisa_' + row.no" value="SI" [(ngModel)]="row.revisaInventarios"> SI</label>
                            <label><input type="radio" [name]="'revisa_' + row.no" value="NO" [(ngModel)]="row.revisaInventarios"> NO</label>
                          </div>
                        </td>
                        <td>
                          <div class="radio-group">
                            <label><input type="radio" [name]="'sugerido_' + row.no" value="SI" [(ngModel)]="row.realizaSugerido"> SI</label>
                            <label><input type="radio" [name]="'sugerido_' + row.no" value="NO" [(ngModel)]="row.realizaSugerido"> NO</label>
                          </div>
                        </td>
                        <td>
                          <div class="radio-group">
                            <label><input type="radio" [name]="'prioriza_' + row.no" value="SI" [(ngModel)]="row.priorizaSurtido"> SI</label>
                            <label><input type="radio" [name]="'prioriza_' + row.no" value="NO" [(ngModel)]="row.priorizaSurtido"> NO</label>
                          </div>
                        </td>
                        <td>
                          <div class="radio-group">
                            <label><input type="radio" [name]="'exhibicion_' + row.no" value="SI" [(ngModel)]="row.mejoraExhibicion"> SI</label>
                            <label><input type="radio" [name]="'exhibicion_' + row.no" value="NO" [(ngModel)]="row.mejoraExhibicion"> NO</label>
                          </div>
                        </td>
                        <td>
                          <div class="radio-group">
                            <label><input type="radio" [name]="'venta_' + row.no" value="SI" [(ngModel)]="row.realizaVenta"> SI</label>
                            <label><input type="radio" [name]="'venta_' + row.no" value="NO" [(ngModel)]="row.realizaVenta"> NO</label>
                          </div>
                        </td>
                        <td>
                          <div class="radio-group">
                            <label><input type="radio" [name]="'exhibicion2_' + row.no" value="SI" [(ngModel)]="row.exhibicion"> SI</label>
                            <label><input type="radio" [name]="'exhibicion2_' + row.no" value="NO" [(ngModel)]="row.exhibicion"> NO</label>
                          </div>
                        </td>
                        <td>
                          <input type="text" class="form-control small-input currency-input" [(ngModel)]="row.monto" [name]="'monto_' + row.no" placeholder="Q 0.00" (input)="formatCurrency($event, row)" (blur)="formatCurrencyOnBlur(row)">
                        </td>
                        <td>
                          <input type="text" class="form-control small-input" [(ngModel)]="row.observaciones" [name]="'observaciones_' + row.no" placeholder="Observaciones">
                        </td>
                        <td>
                          <button 
                            type="button" 
                            (click)="removeEvaluationRow(i)" 
                            class="btn btn-danger btn-sm"
                            [disabled]="evaluationRows.length <= 1"
                          >
                            ✕
                          </button>
                        </td>
                      </tr>
                      <tr *ngIf="evaluationRows.length === 0">
                        <td colspan="12" class="no-data">
                          No hay filas de evaluación. Haga clic en "Agregar Fila" para comenzar.
                        </td>
                      </tr>
                    </tbody>
                    <tfoot *ngIf="evaluationRows.length > 0">
                      <tr class="footer-totals">
                        <td class="footer-label">TOTAL SI</td>
                        <td class="footer-count">{{ getColumnSiCount('identificaSegmento') }}</td>
                        <td class="footer-count">{{ getColumnSiCount('sePresentaSaluda') }}</td>
                        <td class="footer-count">{{ getColumnSiCount('revisaInventarios') }}</td>
                        <td class="footer-count">{{ getColumnSiCount('realizaSugerido') }}</td>
                        <td class="footer-count">{{ getColumnSiCount('priorizaSurtido') }}</td>
                        <td class="footer-count">{{ getColumnSiCount('mejoraExhibicion') }}</td>
                        <td class="footer-count">{{ getColumnSiCount('realizaVenta') }}</td>
                        <td class="footer-count">{{ getColumnSiCount('exhibicion') }}</td>
                        <td class="footer-amount">Q {{ formatTotalAmount() }}</td>
                        <td class="footer-total-si">{{ getTotalSiCount() }} SI TOTAL</td>
                        <td class="footer-label">-</td>
                      </tr>
                      <tr class="footer-count-row">
                        <td class="footer-label">FILAS</td>
                        <td class="footer-total">{{ evaluationRows.length }}</td>
                        <td class="footer-total">{{ evaluationRows.length }}</td>
                        <td class="footer-total">{{ evaluationRows.length }}</td>
                        <td class="footer-total">{{ evaluationRows.length }}</td>
                        <td class="footer-total">{{ evaluationRows.length }}</td>
                        <td class="footer-total">{{ evaluationRows.length }}</td>
                        <td class="footer-total">{{ evaluationRows.length }}</td>
                        <td class="footer-total">{{ evaluationRows.length }}</td>
                        <td class="footer-label">TOTAL</td>
                        <td class="footer-label">{{ evaluationRows.length }} TOTAL</td>
                        <td class="footer-label">-</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </div>

            <!-- Step 3: Review and Confirm -->
            <div *ngIf="currentStep === 3" class="step-content">
              <h2>Revisar y Confirmar</h2>
              
              <div class="review-section">
                <h3>Información Básica</h3>
                <div class="review-item">
                  <strong>Nombre del Promotor:</strong> {{ formData.nombrePromotor }}
                </div>
                <div class="review-item">
                  <strong>Ruta:</strong> {{ formData.ruta }}
                </div>
                <div class="review-item">
                  <strong>Día de Visita:</strong> {{ getDayName(formData.diaVisita) }}
                </div>
                <div class="review-item">
                  <strong>Fecha:</strong> {{ formData.fecha | date:'fullDate' }}
                </div>

                <div class="review-item">
                  <strong>Territorio Cubierto:</strong> {{ formData.territorioCubierto }}
                </div>
                <div class="review-item">
                  <strong>Nombre del Desarrollador:</strong> {{ formData.nombreDesarrollador }}
                </div>
                <div class="review-item">
                  <strong>Puesto:</strong> {{ formData.puesto }}
                </div>
              </div>

              <div class="review-section" *ngIf="evaluationRows.length > 0">
                <h3>Resumen de Evaluaciones</h3>
                <div class="review-item">
                  <strong>Total de Filas de Evaluación:</strong> {{ evaluationRows.length }}
                </div>
                <div class="review-item">
                  <strong>Total de Respuestas "SI":</strong> {{ getTotalSiCount() }}
                </div>
                <div class="review-item">
                  <strong>Monto Total:</strong> Q {{ formatTotalAmount() }}
                </div>
                <div class="review-item">
                  <strong>Porcentaje de Éxito:</strong> {{ getSuccessPercentage() }}%
                </div>
              </div>

              <div class="review-section" *ngIf="evaluationRows.length > 0">
                <h3>Detalle por Criterio</h3>
                <div class="criteria-grid">
                  <div class="criteria-item">
                    <span class="criteria-label">Identifica Segmento:</span>
                    <span class="criteria-count">{{ getColumnSiCount('identificaSegmento') }} / {{ evaluationRows.length }}</span>
                  </div>
                  <div class="criteria-item">
                    <span class="criteria-label">Se Presenta y Saluda:</span>
                    <span class="criteria-count">{{ getColumnSiCount('sePresentaSaluda') }} / {{ evaluationRows.length }}</span>
                  </div>
                  <div class="criteria-item">
                    <span class="criteria-label">Revisa Inventarios:</span>
                    <span class="criteria-count">{{ getColumnSiCount('revisaInventarios') }} / {{ evaluationRows.length }}</span>
                  </div>
                  <div class="criteria-item">
                    <span class="criteria-label">Realiza Sugerido:</span>
                    <span class="criteria-count">{{ getColumnSiCount('realizaSugerido') }} / {{ evaluationRows.length }}</span>
                  </div>
                  <div class="criteria-item">
                    <span class="criteria-label">Prioriza Surtido:</span>
                    <span class="criteria-count">{{ getColumnSiCount('priorizaSurtido') }} / {{ evaluationRows.length }}</span>
                  </div>
                  <div class="criteria-item">
                    <span class="criteria-label">Mejora Exhibición:</span>
                    <span class="criteria-count">{{ getColumnSiCount('mejoraExhibicion') }} / {{ evaluationRows.length }}</span>
                  </div>
                  <div class="criteria-item">
                    <span class="criteria-label">Realiza Venta:</span>
                    <span class="criteria-count">{{ getColumnSiCount('realizaVenta') }} / {{ evaluationRows.length }}</span>
                  </div>
                  <div class="criteria-item">
                    <span class="criteria-label">Exhibición KPI:</span>
                    <span class="criteria-count">{{ getColumnSiCount('exhibicion') }} / {{ evaluationRows.length }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Navigation Buttons -->
            <div class="form-navigation">
              <button 
                type="button" 
                (click)="previousStep()" 
                [disabled]="currentStep === 1"
                class="btn btn-secondary"
              >
                Anterior
              </button>
              
              <button 
                type="button" 
                (click)="nextStep()" 
                *ngIf="currentStep < totalSteps"
                [disabled]="!isCurrentStepValid()"
                class="btn btn-primary"
              >
                Siguiente
              </button>
              
              <button 
                type="submit" 
                *ngIf="currentStep === totalSteps"
                [disabled]="!promotorForm.valid"
                class="btn btn-success"
              >
                Guardar Registro
              </button>
            </div>
          </form>
        </div>

        <!-- Navigation -->
        <nav class="page-nav">
          <a routerLink="/dashboard" class="btn btn-outline">← Volver al Dashboard</a>
        </nav>
      </div>
    </div>
  `,
  styles: [`
    .promotor-form-container {
      min-height: 100vh;
      background-color: #f8f9fa;
    }

    .content-wrapper {
      padding: 2rem;
      max-width: 1056px;
      margin: 0 auto;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .page-header h1 {
      margin: 0;
      color: #343a40;
    }

    .step-indicator {
      background-color: #007bff;
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.875rem;
      font-weight: 600;
    }

    .progress-bar {
      background-color: #e9ecef;
      height: 8px;
      border-radius: 4px;
      margin-bottom: 2rem;
      overflow: hidden;
    }

    .progress-fill {
      background-color: #007bff;
      height: 100%;
      transition: width 0.3s ease;
    }

    .form-container {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      margin-bottom: 2rem;
    }

    .step-content h2 {
      margin: 0 0 1.5rem 0;
      color: #007bff;
      font-size: 1.5rem;
    }

    .vvs-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .vvs-header h2 {
      margin: 0;
    }

    .btn-toggle {
      font-size: 0.875rem;
      padding: 0.5rem 1rem;
      white-space: nowrap;
    }

    .align-center {
      text-align: center;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-bottom: 1rem;
      column-gap: 1rem;
    }

    .vvs-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
    }

    .vvs-column h3 {
      color: #007bff;
      font-size: 1.125rem;
      margin-bottom: 1.5rem;
      text-align: center;
      padding-bottom: 0.5rem;
      border-bottom: 2px solid #e9ecef;
    }

    .vvs-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.5rem;
      background-color: #f8f9fa;
      border-radius: 6px;
      margin-bottom: 0.5rem;
      border: 1px solid #e9ecef;
    }

    .vvs-info {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .vvs-key {
      background-color: #007bff;
      color: white;
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      font-weight: bold;
      font-size: 0.75rem;
      min-width: 35px;
      text-align: center;
    }

    .vvs-key:contains("KPI") {
      background-color: #28a745;
    }

    .vvs-description {
      font-size: 0.875rem;
      color: #495057;
      line-height: 1.3;
    }

    .vvs-select {
      min-width: 100px;
      padding: 0.5rem;
    }

    .comments-section {
      background-color: #ffffff;
      padding: 1rem;
      border-radius: 6px;
      border: 1px solid #dee2e6;
    }

    .comment-block {
      margin-bottom: 1rem;
    }

    .comment-block:last-child {
      margin-bottom: 0;
    }

    .comment-block h4 {
      color: #007bff;
      font-size: 1rem;
      margin: 0 0 0.25rem 0;
      font-weight: 600;
    }

    .comment-block p {
      margin: 0;
      color: #495057;
      font-size: 0.875rem;
      line-height: 1.4;
    }

    .comment-block ul {
      margin: 0;
      padding-left: 1.25rem;
      color: #495057;
      font-size: 0.875rem;
    }

    .comment-block li {
      margin-bottom: 0.5rem;
      line-height: 1.4;
    }

    .comment-block li:last-child {
      margin-bottom: 0;
    }

    .comment-block strong {
      color: #212529;
      font-weight: 600;
    }

    .form-group {
      margin-bottom: 1.5rem;
      margin-left: 1.5rem;
    }

    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: bold;
      color: #555;
    }

    .form-control {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      transition: border-color 0.3s;
    }

    .form-control:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
    }

    .textarea {
      resize: vertical;
      min-height: 100px;
    }

    .error {
      color: #dc3545;
      font-size: 0.75rem;
      margin-top: 0.25rem;
    }

    .review-section {
      background-color: #f8f9fa;
      padding: 1.5rem;
      border-radius: 6px;
      margin-bottom: 1.5rem;
    }

    .review-section h3 {
      margin: 0 0 1rem 0;
      color: #007bff;
      font-size: 1.125rem;
    }

    .review-item {
      margin-bottom: 0.75rem;
      padding: 0.5rem 0;
      border-bottom: 1px solid #dee2e6;
    }

    .review-item:last-child {
      border-bottom: none;
    }

    .review-item strong {
      color: #495057;
      margin-right: 0.5rem;
    }

    .criteria-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 0.5rem;
    }

    .criteria-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.5rem;
      background-color: #ffffff;
      border: 1px solid #dee2e6;
      border-radius: 4px;
    }

    .criteria-label {
      font-size: 0.875rem;
      color: #495057;
      font-weight: 500;
    }

    .criteria-count {
      font-size: 0.875rem;
      font-weight: bold;
      color: #007bff;
      font-family: monospace;
    }

    .form-navigation {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
      margin-top: 2rem;
      padding-top: 2rem;
      border-top: 1px solid #dee2e6;
    }

    .btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
      transition: all 0.3s;
      font-size: 1rem;
      font-weight: 500;
    }

    .btn-primary {
      background-color: #007bff;
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      background-color: #0056b3;
    }

    .btn-secondary {
      background-color: #6c757d;
      color: white;
    }

    .btn-secondary:hover:not(:disabled) {
      background-color: #545b62;
    }

    .btn-success {
      background-color: #28a745;
      color: white;
    }

    .btn-success:hover:not(:disabled) {
      background-color: #218838;
    }

    .btn-outline {
      background-color: transparent;
      border: 1px solid #007bff;
      color: #007bff;
    }

    .btn-outline:hover {
      background-color: #007bff;
      color: white;
    }

    .btn:disabled {
      background-color: #6c757d;
      cursor: not-allowed;
      opacity: 0.6;
    }

    .page-nav {
      text-align: center;
    }

    @media (max-width: 768px) {
      .content-wrapper {
        padding: 1rem;
      }

      .form-row {
        grid-template-columns: 1fr;
      }

      .page-header {
        flex-direction: column;
        gap: 1rem;
        text-align: center;
      }

      .form-navigation {
        flex-direction: column;
      }
    }

    /* Evaluation Table Styles */
    .evaluation-container {
      margin-top: 2rem;
      background-color: #ffffff;
      padding: 1.5rem;
      border-radius: 6px;
      border: 1px solid #dee2e6;
    }

    .evaluation-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .evaluation-container h3 {
      color: #007bff;
      font-size: 1.25rem;
      margin: 0;
      font-weight: 600;
    }

    .btn-add-row {
      font-size: 0.875rem;
      padding: 0.5rem 1rem;
    }

    .btn-sm {
      font-size: 0.75rem;
      padding: 0.25rem 0.5rem;
      line-height: 1.2;
    }

    .btn-danger {
      background-color: #dc3545;
      color: white;
    }

    .btn-danger:hover:not(:disabled) {
      background-color: #c82333;
    }

    .no-data {
      text-align: center;
      color: #6c757d;
      font-style: italic;
      padding: 2rem;
    }

    .table-responsive {
      overflow-x: auto;
      border: 1px solid #dee2e6;
      border-radius: 6px;
    }

    .table-responsive.scrollable {
      max-height: 600px;
      overflow-y: auto;
    }

    .table-responsive.scrollable .evaluation-table thead th {
      position: sticky;
      top: 0;
      z-index: 10;
      background-color: #f8f9fa;
    }

    .table-responsive.scrollable .evaluation-table tfoot td {
      position: sticky;
      bottom: 0;
      z-index: 10;
    }

    .evaluation-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.75rem;
      background-color: white;
    }

    .evaluation-table th {
      background-color: #f8f9fa;
      color: #495057;
      font-weight: 600;
      padding: 0.5rem 0.25rem;
      text-align: center;
      border: 1px solid #dee2e6;
      font-size: 0.65rem;
      line-height: 1.2;
      vertical-align: middle;
    }

    .evaluation-table td {
      padding: 0.25rem;
      text-align: center;
      border: 1px solid #dee2e6;
      vertical-align: middle;
    }

    .row-number {
      font-weight: bold;
      background-color: #f8f9fa !important;
      color: #495057;
      user-select: none;
    }

    .evaluation-table tbody tr:nth-child(even) {
      background-color: #f8f9fa;
    }

    .evaluation-table tbody tr:hover {
      background-color: #e9ecef;
    }

    .evaluation-table tfoot {
      background-color: #007bff;
      color: white;
      font-weight: bold;
    }

    .footer-totals td {
      background-color: #007bff !important;
      color: white !important;
      font-weight: bold;
      text-align: center;
      padding: 0.5rem 0.25rem;
      border: 1px solid #0056b3;
    }

    .footer-count-row td {
      background-color: #28a745 !important;
      color: white !important;
      font-weight: bold;
      text-align: center;
      padding: 0.5rem 0.25rem;
      border: 1px solid #1e7e34;
    }

    .footer-label {
      font-size: 0.7rem;
      text-transform: uppercase;
    }

    .footer-count {
      font-size: 0.8rem;
      font-family: monospace;
    }

    .footer-total {
      font-size: 0.8rem;
      font-family: monospace;
    }

    .footer-amount {
      font-size: 0.75rem;
      font-family: monospace;
      font-weight: bold;
      color: #28a745;
      background-color: #007bff !important;
    }

    .footer-total-si {
      font-size: 0.75rem;
      font-family: monospace;
      font-weight: bold;
      color: #ffc107;
      background-color: #007bff !important;
      text-transform: uppercase;
    }

    .radio-group {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
      margin-left: 0.5rem;
    }

    .radio-group label {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      font-size: 0.65rem;
      margin: 0;
      cursor: pointer;
      min-width: 3rem;
    } 

    .radio-group input[type="radio"] {
      margin: 0;
      width: 12px;
      height: 12px;
      min-width: 1rem;
    }

    .small-input {
      width: 85%;
      padding: 0.1rem;
      font-size: 0.65rem;
      border: 1px solid #ced4da;
      border-radius: 3px;
      text-align: left;
    }

    .currency-input {
      text-align: right;
      font-family: monospace;
    }

    .currency-input::before {
      content: "Q ";
      position: absolute;
      left: 0.25rem;
      color: #6c757d;
    }

    .small-input:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 1px rgba(0, 123, 255, 0.25);
    }

    @media (max-width: 1200px) {
      .evaluation-table {
        font-size: 0.7rem;
      }
      
      .evaluation-table th {
        font-size: 0.6rem;
        padding: 0.4rem 0.2rem;
      }
      
      .evaluation-table td {
        padding: 0.2rem;
      }
    }

    @media (max-width: 992px) {
      .evaluation-table {
        font-size: 0.65rem;
      }
      
      .radio-group label {
        font-size: 0.6rem;
      }
      
      .small-input {
        font-size: 0.6rem;
        padding: 0.2rem;
      }
    }
  `]
})
export class PromotorFormComponent implements OnInit {
  currentStep = 1;
  totalSteps = 3;
  showVvsGrid = true;

  formData: PromotorData = {
    nombrePromotor: '',
    ruta: '',
    diaVisita: 0,
    fecha: '',
    medicionVVS: {
      identificaSegmento: 0,
      sePresentaPorNombre: 0,
      revisaInventarios: 0,
      realizaSugerido: 0,
      priorizaSurtido: 0,
      mejoraExhibicion: 0,
      realizaVenta: 0,
      kpi1: 0
    },
    territorioCubierto: '',
    region: '',
    nombreDesarrollador: '',
    puesto: ''
  };

  evaluationRows: EvaluationRow[] = [];

  ngOnInit() {
    // Initialize form or load existing data if editing
  }

  trackByRowNo(index: number, row: EvaluationRow): number {
    return row.no;
  }

  addEvaluationRow() {
    const newRowNumber = this.evaluationRows.length + 1;
    const newRow: EvaluationRow = {
      no: newRowNumber,
      identificaSegmento: '',
      sePresentaSaluda: '',
      revisaInventarios: '',
      realizaSugerido: '',
      priorizaSurtido: '',
      mejoraExhibicion: '',
      realizaVenta: '',
      exhibicion: '',
      kpi1: '',
      kpi2: '',
      monto: '',
      observaciones: ''
    };
    this.evaluationRows.push(newRow);
  }

  removeEvaluationRow(index: number) {
    if (this.evaluationRows.length > 1) {
      this.evaluationRows.splice(index, 1);
      // Renumber the remaining rows
      this.evaluationRows.forEach((row, i) => {
        row.no = i + 1;
      });
    }
  }

  getColumnSiCount(columnName: keyof EvaluationRow): number {
    return this.evaluationRows.filter(row => row[columnName] === 'SI').length;
  }

  getTotalAmount(): number {
    return this.evaluationRows.reduce((total, row) => {
      if (row.monto && row.monto.trim() !== '') {
        // Remove commas and parse the number
        const numericValue = parseFloat(row.monto.replace(/,/g, ''));
        return total + (isNaN(numericValue) ? 0 : numericValue);
      }
      return total;
    }, 0);
  }

  formatTotalAmount(): string {
    const total = this.getTotalAmount();
    return total.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  getTotalSiCount(): number {
    const siColumns: (keyof EvaluationRow)[] = [
      'identificaSegmento',
      'sePresentaSaluda', 
      'revisaInventarios',
      'realizaSugerido',
      'priorizaSurtido',
      'mejoraExhibicion',
      'realizaVenta',
      'exhibicion'
    ];
    
    return siColumns.reduce((total, column) => {
      return total + this.getColumnSiCount(column);
    }, 0);
  }

  getSuccessPercentage(): number {
    if (this.evaluationRows.length === 0) return 0;
    
    const totalPossibleSi = this.evaluationRows.length * 8; // 8 criteria columns
    const totalSi = this.getTotalSiCount();
    
    return Math.round((totalSi / totalPossibleSi) * 100);
  }

  formatCurrency(event: any, row: EvaluationRow) {
    let value = event.target.value;
    // Remove all non-numeric characters except decimal point and commas
    value = value.replace(/[^\d.,]/g, '');
    
    // Remove existing commas to start fresh
    value = value.replace(/,/g, '');
    
    // Ensure only one decimal point
    const parts = value.split('.');
    if (parts.length > 2) {
      value = parts[0] + '.' + parts.slice(1).join('');
    }
    
    // Limit decimal places to 2
    if (parts[1] && parts[1].length > 2) {
      value = parts[0] + '.' + parts[1].substring(0, 2);
    }
    
    // Add thousand separators to the integer part
    if (parts[0]) {
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      value = parts.join('.');
    }
    
    row.monto = value;
    event.target.value = value;
  }

  formatCurrencyOnBlur(row: EvaluationRow) {
    if (row.monto && row.monto.trim() !== '') {
      // Remove commas for parsing
      let numericValue = row.monto.replace(/,/g, '');
      let value = parseFloat(numericValue);
      if (!isNaN(value)) {
        // Format with 2 decimal places and thousand separators
        const formatted = value.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        });
        row.monto = formatted;
      }
    }
  }

  nextStep() {
    if (this.isCurrentStepValid() && this.currentStep < this.totalSteps) {
      this.currentStep++;
    }
  }

  previousStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  isCurrentStepValid(): boolean {
    switch (this.currentStep) {
      case 1:
        return !!(this.formData.nombrePromotor && 
                 this.formData.ruta && 
                 this.formData.diaVisita && 
                 this.formData.fecha &&
                 this.formData.territorioCubierto && 
                 this.formData.region &&
                 this.formData.nombreDesarrollador && 
                 this.formData.puesto);
      case 2:
        // Check if at least some evaluation rows have been filled
        const hasEvaluations = this.evaluationRows.some(row => 
          row.identificaSegmento || row.sePresentaSaluda || row.revisaInventarios ||
          row.realizaSugerido || row.priorizaSurtido || row.mejoraExhibicion ||
          row.realizaVenta || row.exhibicion
        );
        return hasEvaluations;
      case 3:
        return true; // Review step is always valid if we reached it
      default:
        return false;
    }
  }

  getDayName(dayNumber: number): string {
    const days = ['', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    return days[dayNumber] || '';
  }

  getRegionName(regionCode: string): string {
    const regions: { [key: string]: string } = {
      'M': 'Metropolitana',
      'O': 'Occidente',
      'A': 'Atlántico',
      'R': 'Región Central',
      'N': 'Norte'
    };
    return regions[regionCode] || regionCode;
  }

  getScoreText(score: number): string {
    const scores: { [key: number]: string } = {
      1: 'Deficiente (1)',
      2: 'Regular (2)',
      3: 'Bueno (3)',
      4: 'Muy Bueno (4)',
      5: 'Excelente (5)'
    };
    return scores[score] || 'No evaluado';
  }

  handleSubmit() {
    if (this.currentStep === this.totalSteps) {
      this.savePromotor();
    }
  }

  savePromotor() {
    // Add timestamp
    const promotorData: PromotorData = {
      ...this.formData,
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };

    // Save to localStorage (or send to service)
    this.saveToLocalStorage(promotorData);
    
    // Show success message and redirect
    alert('Registro de promotor guardado exitosamente!');
    // You can navigate to a success page or back to dashboard
  }

  private saveToLocalStorage(data: PromotorData) {
    const existingData = localStorage.getItem('promotores');
    const promotores = existingData ? JSON.parse(existingData) : [];
    promotores.push(data);
    localStorage.setItem('promotores', JSON.stringify(promotores));
  }

  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  toggleVvsGrid() {
    this.showVvsGrid = !this.showVvsGrid;
  }
}
