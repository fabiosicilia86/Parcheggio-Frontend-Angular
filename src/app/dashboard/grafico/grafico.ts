import { Component, Inject, NgZone, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import * as am5 from '@amcharts/amcharts5';
import * as am5xy from '@amcharts/amcharts5/xy';
import am5themes_Animated from '@amcharts/amcharts5/themes/Animated';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormsModule} from '@angular/forms';
import { FormGroup, ReactiveFormsModule, Validators, FormControl } from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import { Utils } from '../../services/utils';
import {ProgressSpinnerMode, MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MAT_DIALOG_DATA, MatDialog, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';

@Component({
  selector: 'app-grafico-dashboard',
  imports: [MatFormFieldModule, FormsModule, ReactiveFormsModule, MatCardModule, MatButtonModule],
  templateUrl: './grafico.html',
  styleUrl: './grafico.css',
})
export class Grafico {

  private root!: am5.Root;
  filtriDate: FormGroup;

  constructor(protected utilsService: Utils, private ref: ChangeDetectorRef) {

    let data_inizio = new Date();
    data_inizio.setDate(1);
    data_inizio.setHours(0);
    data_inizio.setMinutes(0);
    data_inizio.setSeconds(0);

    let data_fine = new Date();
    data_fine.setHours(23);
    data_fine.setMinutes(59);
    data_fine.setSeconds(59);

    this.filtriDate = new FormGroup({
      data_inizio: new FormControl(this.getDateString(data_inizio), Validators.required),
      data_fine: new FormControl(this.getDateString(data_fine), Validators.required)
    });
  }

  ngAfterViewInit() {
    this.initGrafico();
  }

  initGrafico() {
    let root = am5.Root.new("grafico");
    root.setThemes([am5themes_Animated.new(root)]);
    let chart = root.container.children.push(
      am5xy.XYChart.new(root, {
        panY: false,
        layout: root.verticalLayout
      })
    );

    const params = new URLSearchParams({
      data_inizio: this.filtriDate.value.data_inizio,
      data_fine: this.filtriDate.value.data_fine
    }); 
    let endpoint = "api/admin/dashboard/grafico?" + params.toString();
    this.utilsService.httpGetWithToken(endpoint).subscribe({
      next: (data: any) => {

        // Create Y-axis
        let yAxis = chart.yAxes.push(
          am5xy.ValueAxis.new(root, {
            renderer: am5xy.AxisRendererY.new(root, {})
          })
        );

        // Create X-Axis
        let xAxis = chart.xAxes.push(
          am5xy.CategoryAxis.new(root, {
            renderer: am5xy.AxisRendererX.new(root, {}),
            categoryField: "giorno"
          })
        );
        xAxis.data.setAll(data);

        let series = chart.series.push(
          am5xy.ColumnSeries.new(root, {
            name: "Guadagni",
            xAxis: xAxis,
            yAxis: yAxis,
            valueYField: "value",
            categoryXField: "giorno"
          })
        );
        series.data.setAll(data);

        let legend = chart.children.push(am5.Legend.new(root, {}));
        legend.data.setAll(chart.series.values);

        // Add cursor
        //chart.set("cursor", am5xy.XYCursor.new(root, {}));

        this.root = root;
        this.ref.markForCheck();
      },
      error: (error: any) => {
        console.error(error);
        this.utilsService.showSnackBar(error.error);
        this.ref.markForCheck();
      }
    });
  }

  filtraDate() {  
    this.root.dispose();
    this.initGrafico();
  }

  getDateString(date: Date) {
    //const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-based
    const day = String(date.getDate()).padStart(2, '0');

    const hour = String(date.getHours()).padStart(2, '0');
    const minute = String(date.getMinutes()).padStart(2, '0');
    const second = String(date.getSeconds()).padStart(2, '0');
            
    const strDate = year + "-" + month + "-" + day + " " + hour + ":" + minute;
    return strDate;
  }

}
