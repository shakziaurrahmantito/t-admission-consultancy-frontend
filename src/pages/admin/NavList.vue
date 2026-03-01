<template>
	<div class="col-md-10">
        <div class="m-2 my-4">
          <div class="card my-2">
            <div class="card-body">
            <div style="overflow: hidden;">
              <h3 class="float-left">Navbar List</h3>
							<h3 class="float-right">
								<button type="button" class="btn btn-primary" data-toggle="modal" data-target="#insertModal">Add New</button>
							</h3>
            </div>
            <hr>


						<DataTable :data="dataList" :columns="columnss" class="table table-striped">
							<thead>
								<tr>
									<th>SL</th>
									<th>Name</th>
									<th>Parent</th>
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
				
				<p class="text-center text-danger" v-if="$store?.state?.errors?.network_error">{{$store.state.errors.network_error}}</p>
				

          <div class="col-md-11 my-2">
            <input type="text" class="form-control" v-model="insertData.name" placeholder="Name" required>
          </div>

					<div class="col-md-11 my-2">
						<select class="form-control" v-model="insertData.parentid">
							<option value="0">Select</option>
							<option v-for="parentData in parentDatas" :value="parentData.id" :key="parentData.name">{{parentData.name}}</option>
						</select>
					</div>

					<div class="col-md-11 my-2">
            <input type="text" class="form-control" v-model="insertData.link" placeholder="Link" required>
          </div>

          <div class="col-md-11 my-2">
            <input type="number" class="form-control" v-model="insertData.priority" placeholder="Priority" required>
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
				
				<div class="col-md-11 my-2">
            <input type="text" class="form-control" v-model="updateData.name" placeholder="Name" required>
          </div>

					<div class="col-md-11 my-2">
						<select class="form-control" v-model="updateData.parentid">
							<option value="0">Select</option>
							<option v-for="parentData in parentDatas" :value="parentData.id" :key="parentData.name">{{parentData.name}}</option>
						</select>
					</div>

					<div class="col-md-11 my-2">
            <input type="text" class="form-control" v-model="updateData.link" placeholder="Link" required>
          </div>

          <div class="col-md-11 my-2">
            <input type="number" class="form-control" v-model="updateData.priority" placeholder="Priority" required>
          </div>
          <div class="col-md-11 my-2">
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

import myAxios from "../../service/axios.js";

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
						{data : "name"},
						{data : null, render : function(data){
							if(data?.parent != null){
								return data?.parent?.name;
							}else{
								return `Self`;
							}
						}},
						{data : null, render : function(data){
							if(data.status == 1){
								return `<span class="badge bg-success">Active</span>`;
							}else{
								return `<span class="badge bg-danger p-2">Inactive</span>`;
							}
						}},
				],
				parentDatas : [],
				insertData : {name : '', parentid : 0, link : '', priority : ''},
				updateData : {id : '' , name : '', parentid : '', link : '', priority : ''}
			}
  },
	computed : {
		...mapState('NavBar', {
			dataList : state => state.dataList
		})
	},
  methods: {
		async navParentData(){
			try{
				await myAxios
				.get("getNavbar")
				.then((response) => {
					this.parentDatas = response.data.data
				})
			}catch(err){
				console.log(err)
			}
		},
		insert(){
			this.$store.dispatch("NavBar/insert", {data : this.insertData, myModal : insertModal});
			this.insertData = {name : '', parentid : 0, link : '', priority : ''};
		},
		edit(data){
			updateModal.modal("show");
			this.updateData.id 				= data.id;
			this.updateData.name 			= data.name;
			this.updateData.parentid 	= data.parentid;
			this.updateData.link 			= data.link;
			this.updateData.priority 	= data.priority;
			this.updateData.status 		= data.status;
		},
		update() {
			this.$store.dispatch("NavBar/update", {data : this.updateData, myModal : updateModal});
		},
		remove(data) {
			if(confirm("Are you sure delete?")){
				this.$store.dispatch("NavBar/remove", data);
			}
		}
  },
	mounted(){
		this.$store.dispatch("NavBar/getData");
		this.navParentData();

	},
	components : {
		DataTable,
		TheButton
	},
	created(){
		document.title = "Nav List";
	}
};
</script>
