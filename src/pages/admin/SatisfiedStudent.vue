<template>
	<div class="col-md-10">
        <div class="m-2 my-4">
          <div class="card my-2">
            <div class="card-body">
            <div style="overflow: hidden;">
              <h3 class="float-left">Satisfied Student</h3>
							<h3 class="float-right">
								<button type="button" class="btn btn-primary" data-toggle="modal" data-target="#insertModal">Add New</button>
							</h3>
            </div>
            <hr>
						<DataTable :data="dataList" :columns="columnss" class="table table-striped">
							<thead>
								<tr>
									<th>SL</th>
									<th>Image</th>
									<th>Name</th>
									<th>Status</th>
									<th>Action</th>
								</tr>
							</thead>
						<template #column-4="props">
						<Button class="btn btn-primary btn-sm mr-2"
						@click="edit(props.rowData)"
						><i class="fa fa-edit"></i></Button>
						<Button class="btn btn-danger btn-sm"
						@click="remove(props.rowData)"
						><i class="fa fa-trash"></i></Button>
						</template>
						</DataTable>
						<div class="loader" v-if="$store.state.loadding"></div>
            </div>
          </div>
        </div>
  </div>



<!-- Insert modal -->
<div class="modal fade" id="insertModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true" data-backdrop="static">
  <div class="modal-dialog modal-lg" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">Add Data</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
        <span aria-hidden="true">×</span>
        </button>
      </div>
      <div class="modal-body">
      <form enctype="multipart/form-data" @submit.prevent="insert">
				
				<p class="text-center text-danger" v-if="$store?.state?.errors?.network_error">{{$store?.state?.errors?.network_error}}</p>

				<div class="row" v-for="(item, id) in insertData" :key="id">
          <div class="col-md-12 my-2">
            <input type="text" class="form-control" v-model="item.name" placeholder="Name" required>
          </div>
          <div class="col-md-12 my-2">
            <textarea class="form-control" v-model="item.description" placeholder="Description" required></textarea>
          </div>

          <div class="col-md-12 my-2">
            <input type="file" class="form-control-file" id="file" @change="image($event, 0)" required>
          </div>
        </div>
				<TheButton :disabled="$store?.state?.loadding" :text="'Save Change'" :loading="$store.state.loadding"></TheButton>
      </form>
      </div>
    </div>
  </div>
</div>


<!-- Update modal -->
<div class="modal fade" id="updateModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true" data-backdrop="static">
	<div class="modal-dialog modal-lg" role="document">
		<div class="modal-content">
			<div class="modal-header">
				<h5 class="modal-title" id="exampleModalLabel">Update Data</h5>
				<button type="button" class="close" data-dismiss="modal" aria-label="Close">
				<span aria-hidden="true">×</span>
				</button>
			</div>
			<div class="modal-body">

			<form enctype="multipart/form-data" @submit.prevent="update">
				<p class="text-center text-danger" v-if="$store?.state?.errors?.network_error">{{$store.state.errors.network_error}}</p>

					<div class="col-md-12 my-2">
            <input type="text" class="form-control" v-model="updateData.name" placeholder="Enter name" required>
          </div>

          <div class="col-md-12 my-2">
            <textarea class="form-control" v-model="updateData.description" placeholder="Description" required></textarea>
          </div>

          <div class="col-md-12 my-2">
            <input type="file" class="form-control-file" @change="imageUp">
          </div>

          <div class="col-md-12 my-2">
            <select name="status" class="form-control" v-model="updateData.status">
							<option value="1">Active</option>
							<option value="0">Inactive</option>
						</select>
          </div>
				<TheButton :disabled="$store?.state?.loadding" :text="'Save Change'" :loading="$store.state.loadding"></TheButton>
			</form>


			</div>
		</div>
	</div>
</div>

</template>

<script>

import { onMounted } from 'vue';
import { mapState } from 'vuex';
import $ from 'jquery';
import 'bootstrap';

import DataTable from 'datatables.net-vue3';
import DataTablesCore from 'datatables.net';
import TheButton from "../../helper/TheButton.vue";
import  'datatables.net-bs4';
DataTable.use(DataTablesCore);


let updateModal = null;
let insertModal = null;


export default {
	setup(){
		onMounted(()=>{
			updateModal = $("#updateModal");
			insertModal = $("#insertModal");
		})
	},
  data() {
			return {
				columnss : [
						{data : null, render : function(data, type, row, meta){ return `${meta.row + 1}`}},
						{data : null, render : function(data){ 
							return `<img src="${data.image}" style="height: 60px" alt="image"/>`}
						},
						{data : "name"},
						{data : null, render : function(data){
							if(data.status == 1){
								return `<span class="badge bg-success">Active</span>`;
							}else{
								return `<span class="badge bg-danger p-2">Inactive</span>`;
							}
						}},
				],
				insertData : [{name : '', description : '', image : ''}],
				updateData : {id : '', name : '', description : '', image : '', status : ''}
			}
  },
	computed : {
		...mapState('Satisfied', {
			dataList : state => state.dataList
		})
	},
  methods: {
		image(event, index){
			this.insertData[index].image = event.target.files[0] ? event.target.files[0] : "";
		},		
		imageUp(){
			this.updateData.image = event.target.files[0] ? event.target.files[0] : "";
		},
		insert(){
			this.$store.dispatch("Satisfied/insert", {data : this.insertData, myModal : insertModal});
			this.insertData = [{name : '', description : '', image : ''}];
			document.getElementById("file").value = "";
		},
		edit(data){
			updateModal.modal("show");
			this.updateData.id 							= data.id;
			this.updateData.name 						= data.name;
			this.updateData.description 		= data.description;
			this.updateData.status 					= data.status;
		},
		update() {
			this.$store.dispatch("Satisfied/update", {data : this.updateData, myModal : updateModal});
			this.updateData.avatar 	= "";
		},
		remove(data) {
			if(confirm("Are you sure delete?")){
				this.$store.dispatch("Satisfied/remove", data);
			}
		}
  },
	mounted(){
		this.$store.dispatch("Satisfied/getData");
	},
	components : {
		DataTable,
		TheButton
	},
	created(){
    document.title = "Satisfied Student";
  }
};
</script>
