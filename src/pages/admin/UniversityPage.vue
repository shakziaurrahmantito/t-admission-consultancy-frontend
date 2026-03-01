<template>
	<div class="col-md-10">
        <div class="m-2 my-4">
          <div class="card my-2">
            <div class="card-body">
            <div style="overflow: hidden;">
              <h3 class="float-left">University List</h3>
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
									<th>Address</th>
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
				<div class="row" v-for="(item, id) in insertData" :key="id">
          
          <div class="col-md-5 my-2">
            <input type="text" name="name" class="form-control" v-model="item.name" placeholder="University name" required>
          </div>

          <div class="col-md-5 my-2">
            <input type="text" name="name" class="form-control" v-model="item.address" placeholder="Address" required>
          </div>

				<div class="col-md-1 my-2">
					<button class="btn btn-primary" type="button" @click="imagePopUp(id)"><i class="fa fa-upload"></i></button>
					<input :id="'file_'+id" type="file" @change="image($event, id)" style="display:none" />
				</div>

          <div class="col-md-1 my-2">
            <button class="btn btn-danger" type="button" @click="addMoreRemove(item, id)"><i class="fa fa-trash"></i></button>
          </div>

        </div>

				<div class="text-left">
					<button class="btn btn-success" type="button" @click="addMore()">More +</button>
				</div>

				<div class="text-right">
					<TheButton :disabled="$store?.state?.loadding" :text="'Save Change'" :loading="$store.state.loadding"></TheButton>
				</div>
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
				<p class="text-center text-danger" v-if="$store.state.errors.network_error">{{$store.state.errors.network_error}}</p>
				<div class="form-group">
					<input type="text" class="form-control" v-model="updateData.name" placeholder="University name">
					<small class="form-text" v-if="$store.state.errors.name">
						{{$store.state.errors.name[0]}}
					</small>
				</div>
				<div class="form-group">
					<input type="text" class="form-control" v-model="updateData.address" placeholder="Address">
					<small class="form-text" v-if="$store.state.errors.address">
						{{$store.state.errors.address[0]}}
					</small>
				</div>

				<div class="form-group">
					<input type="file" class="form-control" @change="imageUp()">
					<small class="form-text" id="errname"></small>
				</div>

				<div class="form-group">
					<select name="status" class="form-control" v-model="updateData.status">
						<option value="1">Active</option>
						<option value="0">Inactive</option>
					</select>
					<small class="form-text" id="errstatus"></small>
				</div>
				<TheButton :disabled="$store.state.loadding" :text="'Save Change'" :loading="$store.state.loadding"></TheButton>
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
						{data : "name"},
						{data : "address"},
						{data : null, render : function(data){
							if(data.status == 1){
								return `<span class="badge bg-success">Active</span>`;
							}else{
								return `<span class="badge bg-danger p-2">Inactive</span>`;
							}
						}},
				],
				insertData : [{name : '', avatar : '', address : ''}],
				updateData : {id : '',name : '', avatar : '', address : '',status : ''}
			}
  },
	computed : {
		...mapState('university', {
			dataList : state => state.dataList
		})
	},
  methods: {
		imagePopUp(id){
			const input = document.getElementById("file_"+id);
			input.click();
		},
		image(event, index){
			this.insertData[index].avatar = event.target.files[0] ? event.target.files[0] : "";
		},		
		imageUp(){
			this.updateData.avatar = event.target.files[0] ? event.target.files[0] : "";
		},
		addMore(){
			this.insertData.push({name : '', avatar : '', address : ''});
		},
		addMoreRemove(remove, index){
			this.insertData.splice(index, 1);
		},
		insert(){
			this.$store.dispatch("university/insert", {data : this.insertData, myModal : insertModal});
			this.insertData = [{name : '', avatar : '', address : ''}];
		},
		remove(data) {
			if(confirm("Are you sure delete?")){
				this.$store.dispatch("university/remove", data);
			}
		},
		edit(data){
			updateModal.modal("show");
			this.updateData.id 			= data.id;
			this.updateData.name 		= data.name;
			this.updateData.address = data.address;
			this.updateData.status 	= data.status;
		},
		update() {
			this.$store.dispatch("university/update", {data : this.updateData, myModal : updateModal});
			this.updateData.avatar 	= "";
		}
  },
	mounted(){
		this.$store.dispatch("university/getData");
	},
	components : {
		DataTable,
		TheButton
	},
  created(){
    document.title = "University List"
  }
};
</script>
